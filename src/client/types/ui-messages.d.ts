// The messages client scripts send to their pages, by `type`: each entry is the message's `data`,
// and the message is `{ type, data }`. Use `undefined` for a message without `data`. The same
// messages cover `SendNUIMessage`, `SendLoadingScreenMessage` and `SendDuiMessage`, which takes a
// JSON string: type the message as `AmericasmNuiMessage` before you encode it. The client and the
// NUI page both include this file, so `SendNUIMessage` takes only these messages as a table, and
// the page's `onClient` knows each message's `data`. Prefix the types with the resource name.
// `AmericasmDefineNuiMessages` reports `data` that is a function.
interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
  /**
   * Sent when a pong arrives, so the page asks for the new round trip with the
   * `americasm-tstl-template:getLastRoundTrip` callback. Sent in `src/client/main.ts`, handled
   * in `src/ui/src/App.tsx`.
   */
  'americasm-tstl-template:roundTripChanged': undefined;
}> {}
