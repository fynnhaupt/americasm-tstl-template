// The events this resource handles in `src/client`. Only client scripts handle them, so only the
// client's tsconfig includes this file. With an event declared, `AddEventHandler` types its
// handler's arguments.
interface AmericasmClientEvents {
  /** From the server: the answer to a ping, and `sentAt` from that ping. Handled in `src/client/main.ts`. */
  'americasm-tstl-template:pong': (this: void, reply: string, sentAt: number) => void;
}
