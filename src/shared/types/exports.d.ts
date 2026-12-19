// The exports this resource registers in `src/shared`. A shared script runs on both sides, so
// declare its exports once here: client, server and shared scripts all see them. Exports
// registered in `src/client` are declared in `src/client/types/exports.d.ts`, those in `src/server` in
// `src/server/types/exports.d.ts`. `AmericasmDefineExports` reports a function without `this: void`.
interface AmericasmSharedExports extends AmericasmDefineExports<{
  'americasm-tstl-template': {
    /** Returns the server's answer to a ping with `text`. Registered in `src/shared/main.ts`. */
    pong(this: void, text: string): string;
  };
}> {}
