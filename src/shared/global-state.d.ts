// The `GlobalState` keys this resource reads or writes. The server and every client see the same
// values, so every side's tsconfig includes this file. All resources share `GlobalState`: prefix
// the keys with the resource name, and declare only your own. Other keys stay `any`.
interface AmericasmGlobalState {
  /** The word `greet` starts with. Set in `src/server/main.ts`. */
  'americasm-tstl-template:greeting'?: string;
}
