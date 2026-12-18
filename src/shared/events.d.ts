// The events this resource handles in `src/shared`. A shared script runs on both sides, so declare
// its events once here: client, server and shared scripts all see them. Events handled in
// `src/client` are declared in `src/client/events.d.ts`, those in `src/server` in
// `src/server/events.d.ts`. With an event declared, `AddEventHandler` types its handler's
// arguments. Prefix the names with the resource name, as other resources listen on the same names.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- merges into the built-in events; empty until you add one
interface AmericasmSharedEvents {
  // 'americasm-tstl-template:example': (this: void, value: string) => void;
}
