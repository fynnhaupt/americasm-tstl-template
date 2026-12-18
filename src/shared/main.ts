// Declared in `src/shared/exports.d.ts`.
exports('greet', (name: string) => {
  const greeting = GlobalState['americasm-tstl-template:greeting'] ?? 'Hello';
  return `${greeting}, ${name}!`;
});
