// The events this resource handles in `src/shared`. A shared script runs on both sides, so declare
// its events once here: client, server and shared scripts all see them. Events handled in
// `src/client` are declared in `src/client/types/events.d.ts`, those in `src/server` in
// `src/server/types/events.d.ts`. With an event declared, `AddEventHandler` types its handler's
// arguments, and `AmericasmDefineEvents` reports a handler without `this: void`. Prefix the names
// with the resource name, as other resources listen on the same names.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- merges into the built-in events; empty until you add one
interface AmericasmSharedEvents extends AmericasmDefineEvents<{
  // 'americasm-tstl-template:example': (this: void, value: string) => void;
}> {}
