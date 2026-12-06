# Electron Vite Monorepo

[中文文档](./README.zh-CN.md)

> A production-ready Electron desktop application template built with Vue 3 + Vite+, managed as a monorepo with pnpm workspaces and Vite Task.

## Features

- **Electron 44** — Desktop application framework (44.12.1)
- **Vue 3** — Progressive JavaScript framework with `<script setup>` SFC
- **Vite+** — Unified toolchain (`vp`) for Vite, Oxlint, Oxfmt, Vitest, and Vite Task
- **TypeScript** — Full type safety across all packages
- **pnpm Workspaces** — Efficient monorepo dependency management
- **Vite Task** — Cached, dependency-ordered builds via `vp run`
- **Auto Update** — Built-in application updater support (full update + web update)
- **IPC Type Safety** — Typed inter-process communication between main, preload, and renderer
- **Code Obfuscation** — Custom Vite plugin for JavaScript obfuscation

## Project Structure

```
electron-vite-monorepo/
├── apps/
│   ├── electron/          # Electron main process (electron-main)
│   ├── preload/           # Preload scripts (@repo/electron-preload)
│   ├── web/               # Renderer process - Vue 3 app (electron-web)
│   └── docs/              # Documentation site (VitePress, stays on Vite 5)
├── packages/
│   ├── backend-api/       # Backend API client (@roxy/backend-api)
│   ├── shared-types/      # Shared TypeScript types (@repo/shared-types)
│   └── vite-plugin/       # Custom Vite plugins (@repo/vite-plugin)
├── scripts/
│   └── watch.ts           # Dev orchestration script (run with vpx)
├── vite.config.ts         # Root Vite+ config: format, lint, test, staged checks
├── .node-version          # Node.js version read by Vite+
└── pnpm-workspace.yaml    # pnpm workspace, catalog, and Vite alias
```

### Dependency Graph

```
apps/electron (electron-main)
├── @repo/electron-preload
└── @repo/shared-types

apps/preload (@repo/electron-preload)
└── @repo/shared-types

apps/web (electron-web)
├── @repo/electron-preload
└── @repo/shared-types

packages/backend-api (@roxy/backend-api)
└── peer: axios

packages/shared-types (@repo/shared-types)   # Leaf package, type definitions
packages/vite-plugin (@repo/vite-plugin)     # Standalone, obfuscation + minification
```

## Prerequisites

- **Node.js** >= 22.22.1 (this repo pins 22.23.5 in `.node-version`)
- **pnpm** 12.26.0 (`packageManager` in the root `package.json`)

Vite+ reads `.node-version`. With Corepack enabled, `pnpm` follows the `packageManager` field. `vp staged` (the pre-commit check) needs Node `^22.22.1`, `^24.11.0`, or `>=26`.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/buqiyuan/electron-vite-monorepo.git
cd electron-vite-monorepo
```

### 2. Install dependencies

```bash
pnpm install
```

Install runs `vp config --no-agent`, which sets up the Vite+ git hook dispatcher when this clone does not already point `core.hooksPath` somewhere else. The committed hook is `.vite-hooks/pre-commit` and runs `vp staged`.

### 3. Start development

```bash
pnpm dev
```

This will:

1. Start the Vite dev server for the renderer (web) process
2. Build and watch the preload scripts
3. Build and watch the main process, then launch Electron with `--inspect`

`pnpm dev` runs the repo script through `vpx`. `vp dev` is the built-in Vite server and is not the Electron dev entry.

### For China Users / 中国用户

If you are in China, you can use the Taobao npm mirror for faster downloads. Uncomment the following lines in `.npmrc`:

```ini
registry = https://registry.npmmirror.com
```

For Electron binary downloads, run:

```bash
pnpm config set electron_mirror "https://npmmirror.com/mirrors/electron/"
```

Or set environment variables:

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Electron app in development mode with HMR |
| `pnpm dev:p` | Run each package `dev` script in parallel, except the root orchestrator |
| `pnpm build` | Build every package that defines `build`, with Vite Task caching |
| `pnpm pack:dev` | Build and package the Electron app (development) |
| `pnpm pack:prod` | Build and package the Electron app (production) |
| `pnpm lint` | Oxlint across the repo |
| `pnpm lint:fix` | Auto-fix Oxlint issues |
| `pnpm check` | Format, lint, and type-check (`vp check`) |
| `pnpm typecheck` | `tsc` / `vue-tsc` in packages that define `typecheck` |
| `pnpm test` | Vitest via `vp test` (passes when the repo has no test files) |
| `pnpm clean:cache` | Clear build caches |
| `pnpm clean:lib` | Remove all `node_modules` directories |
| `pnpm reinstall` | Clean lock file and reinstall all dependencies |

Built-in `vp` commands (`vp dev`, `vp build`, `vp test`, `vp lint`) are not the `package.json` scripts. Use `vp run <name>` or `pnpm <name>` when you want the script.

## Tech Stack

| Category | Technology |
| --- | --- |
| Desktop Framework | Electron 44.12.1 |
| Frontend Framework | Vue 3 |
| Build Tool | Vite+ 1.9 (Vite 8.4 core) |
| Language | TypeScript 6 |
| Monorepo | pnpm Workspaces + Vite Task |
| Linting / Format | Oxlint and Oxfmt (`vp check`) |
| Packaging | electron-builder |
| Auto Update | electron-updater |

Electron 44 ships Chromium 152 and Node 24. It no longer publishes Windows ia32 or Linux armv7l builds, and it requires macOS 13 or newer. The Windows installer target is x64 only.

TypeScript stays on 6.0.3. TypeScript 7 drops the JavaScript compiler API that `vue-tsc` and `vite-plugin-dts` still call. VitePress 1.6 still builds with Vite 5; the app and library packages use the Vite+ core.

## License

[MIT](./LICENSE)

## Author

[buqiyuan](https://github.com/buqiyuan)
