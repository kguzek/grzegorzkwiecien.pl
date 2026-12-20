#!/bin/sh
set -eu

container=$(docker run --detach \
  --publish 127.0.0.1::3000 \
  --mount "type=bind,source=$PWD/nginx.conf,target=/etc/nginx/conf.d/default.conf,readonly" \
  --mount "type=bind,source=$PWD/dist,target=/usr/share/nginx/html,readonly" \
  nginx:alpine)

cleanup() {
  result=$?
  if [ "$result" -ne 0 ]; then
    echo "nginx smoke test failed (exit $result); container state and logs:" >&2
    docker inspect --format 'state={{json .State}} ports={{json .NetworkSettings.Ports}}' "$container" >&2 || :
    docker logs --tail 100 "$container" >&2 || :
  fi
  docker rm --force "$container" >/dev/null || :
  exit "$result"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

address=$(docker port "$container" 3000/tcp)
export STATIC_TEST_URL="http://$address"
echo "Checking nginx readiness at $STATIC_TEST_URL/en"

# The published port can briefly refuse or reset connections during startup.
# Retry transport errors only: an actual non-200 response is a test failure.
attempt=1
while ! status=$(curl --disable --noproxy '*' --silent --show-error \
  --connect-timeout 1 --max-time 2 --output /dev/null --write-out '%{http_code}' \
  "$STATIC_TEST_URL/en"); do
  if [ "$attempt" -ge 20 ] || [ "$(docker inspect --format '{{.State.Running}}' "$container")" != "true" ]; then
    echo "nginx never became ready on $STATIC_TEST_URL/en (attempt $attempt)" >&2
    exit 1
  fi
  attempt=$((attempt + 1))
  sleep 1
done
if [ "$status" != "200" ]; then
  echo "nginx returned HTTP $status for $STATIC_TEST_URL/en; expected 200" >&2
  exit 1
fi

node --test scripts/static.test.mjs
