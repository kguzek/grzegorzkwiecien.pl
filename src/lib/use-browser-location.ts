import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useBrowserLocation() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.href,
    () => "",
  );
}
