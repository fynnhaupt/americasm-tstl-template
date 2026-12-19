// Declared in `src/shared/types/exports.d.ts`. The server answers pings with it; as a shared export,
// client scripts can call it too.
exports('pong', (text: string) => {
  const word = GlobalState['americasm-tstl-template:pong'] ?? 'pong';
  return text === 'ping' ? word : `${word}: ${text}`;
});
