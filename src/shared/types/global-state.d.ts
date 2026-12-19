// The `GlobalState` keys this resource reads or writes. The server and every client see the same
// values, so every side's tsconfig includes this file. All resources share `GlobalState`: prefix
// the keys with the resource name, and declare only your own. Other keys stay `any`.
// `AmericasmDefineGlobalState` reports a key that isn't optional, as a key is `nil` until something
// sets it, and a value that is a function.
interface AmericasmGlobalState extends AmericasmDefineGlobalState<{
  /** The word `pong` answers with. Set in `src/server/main.ts`. */
  'americasm-tstl-template:pong'?: string;
}> {}
