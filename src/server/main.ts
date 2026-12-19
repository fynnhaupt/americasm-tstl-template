// Typed in `src/shared/types/global-state.d.ts`.
GlobalState['americasm-tstl-template:pong'] = 'pong';

// Ping pong: a client sends a ping, the server answers it with the shared `pong` export.
// The event is typed in `src/server/types/events.d.ts`.
let pingsAnswered = 0;

RegisterNetEvent('americasm-tstl-template:ping');
AddEventHandler('americasm-tstl-template:ping', (text, sentAt) => {
  // A client can send anything: check the arguments before you use them. `source` is set for every
  // net event; the check narrows its type, which is `undefined` before the first handler.
  if (typeof text !== 'string' || typeof sentAt !== 'number' || source === undefined) return;

  pingsAnswered += 1;
  const reply = exports['americasm-tstl-template'].pong(text);
  TriggerClientEvent('americasm-tstl-template:pong', source, reply, sentAt);
});

// Declared in `src/server/types/exports.d.ts`.
exports('getPingsAnswered', () => pingsAnswered);

// Makes this file a module, so TypeScriptToLua keeps its top-level variables local in Lua.
export {};
