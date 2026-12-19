// The exports this resource registers in `src/server`. Only server scripts can call them, so
// only the server's tsconfig includes this file. `AmericasmDefineExports` reports a function
// without `this: void`.
interface AmericasmServerExports extends AmericasmDefineExports<{
  'americasm-tstl-template': {
    /** Returns how many pings the server has answered. Registered in `src/server/main.ts`. */
    getPingsAnswered(this: void): number;
  };
}> {}
