// The NUI callbacks this resource registers in `src/client`. The client and the NUI page both
// include this file, so `RegisterNUICallback` and the page's `AmericasmNuiCallback` messages agree:
// `payload` is what the page sends, `reply` what the handler passes to `cb`.
interface AmericasmNuiCallbacks {
  /**
   * Answers with the round trip of the last `/ping` in milliseconds; `roundTrip` is missing before
   * the first pong. Registered in `src/client/main.ts`.
   */
  'americasm-tstl-template:getLastRoundTrip': {
    reply: { roundTrip?: number };
  };
}
