// The exports this resource offers to server scripts: those registered in `src/server` and in
// `src/shared`. An export registered in a shared script exists on both sides, so declare it here
// and in `src/client/exports.d.ts`.
interface AmericasmServerExports {
  'americasm-tstl-template': {
    /** Returns a greeting for `name`. Registered in `src/shared/main.ts`. */
    greet(this: void, name: string): string;
  };
}
