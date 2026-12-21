## Project

AmericasM TSTL template: a starter resource for [AmericasM](https://github.com/Vonsek/AmericasM) with client, shared and server scripts in TypeScript compiled to Lua by TypeScriptToLua, and a React NUI page.

## Stack

pnpm, Node 26.

- Language: TypeScript 6
- Scripts: `typescript-to-lua`, Lua 5.4 target, one Lua bundle per side
- UI: React 19, Vite 8, React Compiler (Babel preset)
- Types: `@americasm-sdk/tstl-types` (scripts), `@americasm-sdk/ts-types` (UI)
- Tooling: `eslint` (`typescript-eslint`, React Hooks, React Refresh), `prettier`, `husky`, `lint-staged`

There are no tests.

## Layout

- `src/client/` — client script, entry `main.ts`, bundled to `dist/client.lua`; its declaration files are in `src/client/types/`
- `src/shared/` — shared script, entry `main.ts`, bundled to `dist/shared.lua`; its declaration files are in `src/shared/types/`
- `src/server/` — server script, entry `main.ts`, bundled to `dist/server.lua`; its declaration files are in `src/server/types/`
- `src/ui/` — NUI page (Vite root), built to `dist/ui/`
- `stream/` — streamed assets, optional; copied into `build/` when it exists and declared under `[stream]` in `resource.toml`
- `scripts/` — Node build helpers: `clean.ts` removes `dist/`, `pack.ts` copies `dist/`, `stream/` (if present), `resource.toml`, README and license into `build/`
- `resource.toml` — the resource manifest; see https://americasm.tech/docs#manifest
- `tsconfig.*.json` — one project per target: `client`, `shared`, `server` (TSTL), `ui` (Vite), `node` (`vite.config.ts` and `scripts/`)

Each side only sees its own globals: `tsconfig.client.json` loads `@americasm-sdk/tstl-types/client`, and so on. Code in `src/client`, `src/shared` and `src/server` is compiled to Lua, so use only what TypeScriptToLua supports and no Node or DOM APIs. `dist/` and `build/` are generated; do not edit them.

When you add a script file or NUI asset, check that `resource.toml` still lists what the resource needs.

## Commands

| Command           | Purpose                                                          |
| ----------------- | ---------------------------------------------------------------- |
| `pnpm dev`        | Watch and rebuild UI and all three Lua bundles                   |
| `pnpm build`      | Clean `dist/`, build UI and Lua bundles, pack into `build/`      |
| `pnpm build:ui`   | Build only the UI; same for `build:client`, `:shared`, `:server` |
| `pnpm lint`       | ESLint, zero warnings allowed                                    |
| `pnpm lint:fix`   | ESLint with fixes                                                |
| `pnpm format`     | Prettier check                                                   |
| `pnpm format:fix` | Prettier                                                         |

There is no separate type-check script: TSTL reports type errors when it compiles, and `vite-plugin-checker` reports them during the UI build.

A Husky pre-commit hook runs lint-staged: ESLint with fixes and Prettier on staged code, Prettier on other staged files.

## Conventions

- Run `pnpm lint`, `pnpm format` and `pnpm build` before you call a change done.
- Keep each side's code in its own folder; put code that must run on both client and server in `src/shared/`.
