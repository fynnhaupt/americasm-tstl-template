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
| `scripts/`      | Build helpers that clean `dist/` and pack `build/` |                    |

Each script folder is a separate TypeScript project with only its own side's types, so client functions are not available in server code, and the other way round. Each folder is bundled into one Lua file, starting from its `main.ts`.

The scripts run as Lua, not JavaScript: use the AmericasM API and the language features TypeScriptToLua supports, not Node.js or browser APIs. See TypeScriptToLua's [caveats](https://typescripttolua.github.io/docs/caveats).

If you add files the resource needs at runtime, list them in `resource.toml`. Its format is described in the [manifest docs](https://americasm.tech/docs#manifest).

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
