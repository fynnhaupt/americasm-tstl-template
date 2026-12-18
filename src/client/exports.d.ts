// The exports this resource offers to client scripts: those registered in `src/client` and in
// `src/shared`. An export registered in a shared script exists on both sides, so declare it here
// and in `src/server/exports.d.ts`.
interface AmericasmClientExports {
  'americasm-tstl-template': {
    /** Returns a greeting for `name`. Registered in `src/shared/main.ts`. */
    greet(this: void, name: string): string;
  };
}
