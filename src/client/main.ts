// Ping pong: `/ping [text]` sends a ping to the server, which answers with a pong.
// The event is typed in `src/client/types/events.d.ts`.
let lastRoundTrip: number | undefined;

RegisterCommand('ping', (_source, args) => {
  const text = args.length > 0 ? args.join(' ') : 'ping';
  TriggerServerEvent('americasm-tstl-template:ping', text, GetGameTimer());
});

RegisterNetEvent('americasm-tstl-template:pong');
AddEventHandler('americasm-tstl-template:pong', (reply, sentAt) => {
  lastRoundTrip = GetGameTimer() - sentAt;
  print(`${reply} (${lastRoundTrip} ms)`);

  // Declared in `src/client/types/ui-messages.d.ts`, which the NUI page includes too.
  SendNUIMessage({ type: 'americasm-tstl-template:roundTripChanged' });
});

// Declared in `src/client/types/exports.d.ts`.
exports('getLastRoundTrip', () => lastRoundTrip);

// Declared in `src/client/types/nui-callbacks.d.ts`, which the NUI page includes too.
RegisterNUICallback('americasm-tstl-template:getLastRoundTrip', (_data, cb) => {
  cb({ roundTrip: lastRoundTrip });
});

// Makes this file a module, so TypeScriptToLua keeps its top-level variables local in Lua.
export {};
