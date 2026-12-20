#!/bin/sh
set -eu

container=$(docker run --detach --rm \
  --publish 127.0.0.1::3000 \
  --volume "$PWD/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
  --volume "$PWD/dist:/usr/share/nginx/html:ro" \
  nginx:alpine)
trap 'docker stop "$container" >/dev/null' EXIT

port=$(docker port "$container" 3000/tcp | cut -d: -f2)
export STATIC_TEST_URL="http://127.0.0.1:$port"
curl --fail --silent --retry 5 --retry-connrefused "$STATIC_TEST_URL/en" >/dev/null
node --test scripts/static.test.mjs
