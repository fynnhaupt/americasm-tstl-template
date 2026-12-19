// The NUI callbacks this resource registers in `src/client`. The client and the NUI page both
// include this file, so `RegisterNUICallback` and the page's `AmericasmNuiCallback` messages agree:
// `payload` is what the page sends, `reply` what the handler passes to `cb`.
// `AmericasmDefineNuiCallbacks` reports any other key, such as a misspelled `payload`, and a
// `payload` that isn't a table.
interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{
  /**
   * Answers with the round trip of the last `/ping` in milliseconds; `roundTrip` is missing before
   * the first pong. Registered in `src/client/main.ts`.
   */
  'americasm-tstl-template:getLastRoundTrip': {
    reply: { roundTrip?: number };
  };
}> {}
