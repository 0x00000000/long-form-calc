import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// False while rendering on the server and during web hydration, true after.
// Use it to delay output that depends on the client, such as the window size,
// so the first client render matches the server HTML. On native there is no
// server render, so it is true from the first render.
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
