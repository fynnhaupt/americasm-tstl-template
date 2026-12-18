// The exports this resource registers in `src/shared`. A shared script runs on both sides, so
// declare its exports once here: client, server and shared scripts all see them. Declare an export
// registered in `src/client` in `AmericasmClientExports`, one in `src/server` in
// `AmericasmServerExports`.
interface AmericasmSharedExports {
  'americasm-tstl-template': {
    /** Returns a greeting for `name`. Registered in `src/shared/main.ts`. */
    greet(this: void, name: string): string;
  };
}
