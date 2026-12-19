// The exports this resource registers in `src/client`. Only client scripts can call them, so
// only the client's tsconfig includes this file. `AmericasmDefineExports` reports a function
// without `this: void`.
interface AmericasmClientExports extends AmericasmDefineExports<{
  'americasm-tstl-template': {
    /**
     * Returns the round trip of the last `/ping` in milliseconds, or `undefined` before the first
     * pong. Registered in `src/client/main.ts`.
     */
    getLastRoundTrip(this: void): number | undefined;
  };
}> {}
