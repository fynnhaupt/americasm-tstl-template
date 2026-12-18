// The events this resource handles in `src/server`. Only server scripts handle them, so only the
// server's tsconfig includes this file. With an event declared, `AddEventHandler` types its
// handler's arguments.
interface AmericasmServerEvents {
  /**
   * From a client: `text` to answer, and the client's `GetGameTimer()` when it was sent. Handled
   * in `src/server/main.ts`.
   */
  'americasm-tstl-template:ping': (this: void, text: string, sentAt: number) => void;
}
