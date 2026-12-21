# AmericasM TSTL Template

## What is this?

A starter resource for [AmericasM](https://github.com/Vonsek/AmericasM). You write the client, shared and server scripts in TypeScript, and [TypeScriptToLua](https://typescripttolua.github.io) compiles them to Lua. The NUI page is built with React and [Vite](https://vite.dev).

Types come from the [AmericasM SDK](https://github.com/fynnhaupt/americasm-sdk):

- [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types) for the scripts
- [`@americasm-sdk/ts-types`](https://www.npmjs.com/package/@americasm-sdk/ts-types) for the NUI page

## Getting started

Requires [Node.js](https://nodejs.org) 26 and [pnpm](https://pnpm.io).

1. Create your repository from this template, or clone it.
2. Make it yours, as described in [Using this template](#using-this-template).
3. Install the dependencies:

   ```sh
   pnpm install
   ```

4. Build the resource:

   ```sh
   pnpm build
   ```

The finished resource is in `build/`.

## Using this template

A few files still point to this template. Change them for your resource:

| File                     | What to change                                                                  |
| ------------------------ | ------------------------------------------------------------------------------- |
| `resource.toml`          | `name` and `author` of your resource; the version is set on each release        |
| `package.json`           | `name`, `description` and `repository.url`; set `version` to `0.0.0`            |
| `.changeset/config.json` | `repo` in the `changelog` entry, as `owner/repository`, so changelog links work |
| `src/ui/index.html`      | The page `<title>`                                                              |
| `src/**/*`               | The `americasm-tstl-template` prefix of events, exports and `GlobalState` keys  |

If the template came with a `CHANGELOG.md`, delete it, so your changelog starts with your first release.

For releases, let GitHub Actions open pull requests: in your repository, go to **Settings → Actions → General** and turn on **Allow GitHub Actions to create and approve pull requests**.

## Releases

Releases are made with [Changesets](https://github.com/changesets/changesets):

1. With each change, run `pnpm changeset`, pick the bump and describe the change. Commit the file it adds to `.changeset/`.
2. When it lands on `main`, the Deploy workflow opens a "Version Packages" pull request that raises the version in `package.json` and `resource.toml` and writes `CHANGELOG.md`.
3. When you merge that pull request, the workflow lints, builds, tags `v<version>` and attaches the packed resource to the GitHub release as `<name>.zip`.

## Layout

| Path            | Contents                                           | Output             |
| --------------- | -------------------------------------------------- | ------------------ |
| `src/client/`   | Client script, entry `main.ts`                     | `dist/client.lua`  |
| `src/shared/`   | Shared script, entry `main.ts`                     | `dist/shared.lua`  |
| `src/server/`   | Server script, entry `main.ts`                     | `dist/server.lua`  |
| `src/ui/`       | NUI page (React)                                   | `dist/ui/`         |
| `resource.toml` | Resource manifest                                  | Copied to `build/` |
| `stream/`       | Streamed assets, optional                          | Copied to `build/` |
| `scripts/`      | Build helpers that clean `dist/` and pack `build/` |                    |

Each script folder is a separate TypeScript project with only its own side's types, so client functions are not available in server code, and the other way round. Each folder is bundled into one Lua file, starting from its `main.ts`.

The scripts run as Lua, not JavaScript: use the AmericasM API and the language features TypeScriptToLua supports, not Node.js or browser APIs. See TypeScriptToLua's [caveats](https://typescripttolua.github.io/docs/caveats).

If you add files the resource needs at runtime, list them in `resource.toml`. Its format is described in the [manifest docs](https://americasm.tech/docs#manifest).

To ship streamed assets, put them in a `stream/` folder in the root. `pnpm build` copies it to `build/` when it exists. Also declare the assets in `resource.toml`:

```toml
[stream]
assets = ["stream/**/*"]
```

## Types

### More SDK types

Each `tsconfig.*.json` loads one entry of the type packages in `types`: `@americasm-sdk/tstl-types/client`, `/shared` or `/server` for the scripts, and `@americasm-sdk/ts-types/ui` for the NUI page. The packages have more entries, for example for the exports of built-in resources such as `americasm-admin`, and for resources that import `@americasm-lib`, `americasm-compat-fivem` or MySQL. When your resource needs one, add it next to the existing entry, in the tsconfig of each side that uses it:

```json
"types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/client/exports"]
```

The entries, and when to add each one, are listed in the package READMEs:

- [`@americasm-sdk/tstl-types`](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/tstl-types#entries) for `tsconfig.client.json`, `tsconfig.shared.json` and `tsconfig.server.json`
- [`@americasm-sdk/ts-types`](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/ts-types#entries) for `tsconfig.ui.json`

### Your events, exports and GlobalState keys

The SDK only knows AmericasM's own events and exports. Declare your resource's in the `.d.ts` files in each side's `types` folder, so `AddEventHandler` types the handler's arguments, `exports['your-resource']` types its functions, and `GlobalState` types its values:

| File                                  | Declare here                                                  | Interface                | Seen by                |
| ------------------------------------- | ------------------------------------------------------------- | ------------------------ | ---------------------- |
| `src/shared/types/events.d.ts`        | Events that shared scripts handle                             | `AmericasmSharedEvents`  | Client, shared, server |
| `src/client/types/events.d.ts`        | Events that client scripts handle                             | `AmericasmClientEvents`  | Client                 |
| `src/server/types/events.d.ts`        | Events that server scripts handle                             | `AmericasmServerEvents`  | Server                 |
| `src/shared/types/exports.d.ts`       | Exports that shared scripts register                          | `AmericasmSharedExports` | Client, shared, server |
| `src/client/types/exports.d.ts`       | Exports that client scripts register                          | `AmericasmClientExports` | Client                 |
| `src/server/types/exports.d.ts`       | Exports that server scripts register                          | `AmericasmServerExports` | Server                 |
| `src/shared/types/global-state.d.ts`  | `GlobalState` keys your resource reads or writes, on any side | `AmericasmGlobalState`   | Client, shared, server |
| `src/client/types/nui-callbacks.d.ts` | NUI callbacks that client scripts register for the NUI page   | `AmericasmNuiCallbacks`  | Client, NUI page       |
| `src/client/types/ui-messages.d.ts`   | Messages client scripts send to their pages                   | `AmericasmNuiMessages`   | Client, NUI page       |

Declare each event or export once, by the side that handles or registers it, not by the side that triggers or calls it. For example, the server triggers `americasm-tstl-template:pong` and the client handles it, so it is declared in `src/client/types/events.d.ts`:

```ts
interface AmericasmClientEvents extends AmericasmDefineEvents<{
  'americasm-tstl-template:pong': (this: void, reply: string, sentAt: number) => void;
}> {}
```

Exports are grouped by the resource name, which must match `name` in `resource.toml`:

```ts
interface AmericasmSharedExports extends AmericasmDefineExports<{
  'americasm-tstl-template': {
    pong(this: void, text: string): string;
  };
}> {}
```

NUI callbacks have a `payload`, what the page sends and the handler gets as `data`, and a `reply`, what the handler passes to `cb`. Leave out `payload` when the page sends nothing. `tsconfig.ui.json` includes `src/client/types/nui-callbacks.d.ts` too, so `RegisterNUICallback` in the client and `AmericasmNuiCallback` and `AmericasmNuiReply` in the page share the same types:

```ts
interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{
  'americasm-tstl-template:getLastRoundTrip': { reply: { roundTrip?: number } };
}> {}
```

Messages are declared by `type`: each entry is the message's `data`, and the message is `{ type, data }`. The same messages cover `SendNUIMessage`, `SendLoadingScreenMessage` and `SendDuiMessage`. `tsconfig.ui.json` includes `src/client/types/ui-messages.d.ts` too, so `SendNUIMessage` in the client takes only declared messages, and `onClient` in the page knows each message's `data`:

```ts
interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
  'americasm-tstl-template:roundTripChanged': undefined;
}> {}
```

```ts
// Returns a function that stops listening, so it fits a `useEffect` as is.
useEffect(
  () => onClient('americasm-tstl-template:roundTripChanged', () => void lastRoundTrip.refetch()),
  []
);
```

Pass the entries through the define type of each interface, as above: `AmericasmDefineEvents`, `AmericasmDefineExports`, `AmericasmDefineNuiCallbacks`, `AmericasmDefineNuiMessages` and `AmericasmDefineGlobalState`. It reports an entry with the wrong shape at its declaration, such as a misspelled `payload`, a handler without `this: void` or a `GlobalState` key that isn't optional. Without it, such an entry compiles and only gives wrong types. The check doesn't run where `skipLibCheck` is on, so the client, shared and server tsconfigs leave it off. `tsconfig.ui.json` keeps Vite's default `skipLibCheck: true`; the client build checks `nui-callbacks.d.ts` and `ui-messages.d.ts` instead.

Write `this: void` first in each function, so TypeScriptToLua calls it with `.` and not `:`. Other resources use the same event names and `GlobalState`, so prefix your names and keys with the resource name, and declare only your own. Other `GlobalState` keys stay `any`.

The rules for each interface are in the `tstl-types` README: [`GlobalState`](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/tstl-types#globals), [event types](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/tstl-types#event-types), [NUI callbacks](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/tstl-types#nui-callbacks), [messages](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/tstl-types#messages) and [exports](https://github.com/fynnhaupt/americasm-sdk/tree/main/packages/tstl-types#exports).

## Development

Run these from the root:

| Command           | What it does                                                            |
| ----------------- | ----------------------------------------------------------------------- |
| `pnpm dev`        | Rebuild the UI and the Lua bundles into `dist/` whenever a file changes |
| `pnpm build`      | Clean `dist/`, build everything, and pack the resource into `build/`    |
| `pnpm lint`       | Lint with ESLint                                                        |
| `pnpm lint:fix`   | Lint and fix with ESLint                                                |
| `pnpm format`     | Check formatting with Prettier                                          |
| `pnpm format:fix` | Fix formatting with Prettier                                            |

To build one part only, run `pnpm build:ui`, `pnpm build:client`, `pnpm build:shared` or `pnpm build:server`.

Type errors are reported by TypeScriptToLua when it compiles the scripts, and by Vite when it builds the UI.

A pre-commit hook runs ESLint and Prettier on staged files.
