# Electron Vite Monorepo

[English](./README.md)

> 一个基于 Vue 3 + Vite+ 构建的生产级 Electron 桌面应用模板，使用 pnpm workspaces 和 Vite Task 进行 monorepo 管理。

## 特性

- **Electron 44** — 桌面应用框架（44.12.1）
- **Vue 3** — 渐进式 JavaScript 框架，支持 `<script setup>` SFC
- **Vite+** — 统一工具链（`vp`），覆盖 Vite、Oxlint、Oxfmt、Vitest 和 Vite Task
- **TypeScript** — 所有包全类型安全
- **pnpm Workspaces** — 高效的 monorepo 依赖管理
- **Vite Task** — 通过 `vp run` 做带缓存、按依赖顺序的构建
- **自动更新** — 内置应用更新支持（全量更新 + Web 更新）
- **IPC 类型安全** — 主进程、预加载脚本和渲染进程之间的类型化进程间通信
- **代码混淆** — 自定义 Vite 插件实现 JavaScript 代码混淆

## 项目结构

```
electron-vite-monorepo/
├── apps/
│   ├── electron/          # Electron 主进程 (electron-main)
│   ├── preload/           # 预加载脚本 (@repo/electron-preload)
│   ├── web/               # 渲染进程 - Vue 3 应用 (electron-web)
│   └── docs/              # 文档站点 (VitePress，仍使用 Vite 5)
├── packages/
│   ├── backend-api/       # 后端 API 客户端 (@roxy/backend-api)
│   ├── shared-types/      # 共享 TypeScript 类型 (@repo/shared-types)
│   └── vite-plugin/       # 自定义 Vite 插件 (@repo/vite-plugin)
├── scripts/
│   └── watch.ts           # 开发编排脚本（用 vpx 运行）
├── vite.config.ts         # 根 Vite+ 配置：格式化、lint、测试、暂存检查
├── .node-version          # Vite+ 读取的 Node.js 版本
└── pnpm-workspace.yaml    # pnpm 工作区、catalog 和 Vite 别名
```

### 依赖关系图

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

packages/shared-types (@repo/shared-types)   # 基础类型定义包
packages/vite-plugin (@repo/vite-plugin)     # 独立插件，代码混淆 + 压缩
```

## 环境要求

- **Node.js** >= 22.22.1（仓库在 `.node-version` 中固定为 22.23.5）
- **pnpm** 12.26.0（根 `package.json` 的 `packageManager`）

Vite+ 读取 `.node-version`。启用 Corepack 后，`pnpm` 会跟随 `packageManager`。`vp staged`（提交前检查）需要 Node `^22.22.1`、`^24.11.0` 或 `>=26`。

## 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/buqiyuan/electron-vite-monorepo.git
cd electron-vite-monorepo
```

### 2. 安装依赖

```bash
pnpm install
```

安装时会执行 `vp config --no-agent`。如果当前克隆的 `core.hooksPath` 还没有指向别处，它会装上 Vite+ 的 git hook 调度器。仓库里提交的钩子是 `.vite-hooks/pre-commit`，内容是 `vp staged`。

### 3. 启动开发模式

```bash
pnpm dev
```

这将会：

1. 启动渲染进程（Web）的 Vite 开发服务器
2. 构建并监听预加载脚本的变化
3. 构建并监听主进程的变化，然后启动 Electron（带 `--inspect` 调试标志）

`pnpm dev` 通过 `vpx` 运行仓库脚本。`vp dev` 是 Vite+ 内置的开发服务器，不是 Electron 的开发入口。

### 🇨🇳 中国用户加速指南

如果你在中国大陆，建议使用**淘宝 npm 镜像源**来加速依赖下载。

#### 方式一：修改 `.npmrc` 文件

取消 `.npmrc` 文件中以下行的注释：

```ini
registry = https://registry.npmmirror.com
```

#### 方式二：配置 Electron 镜像

Electron 二进制文件下载较慢时，可以配置 Electron 淘宝镜像：

```bash
pnpm config set electron_mirror "https://npmmirror.com/mirrors/electron/"
```

#### 方式三：设置环境变量

你也可以通过设置环境变量来配置所有镜像：

```bash
# Electron 二进制文件镜像
export ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/

# Electron Builder 二进制文件镜像
export ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/
```

Windows 用户可以使用：

```powershell
$env:ELECTRON_MIRROR = "https://npmmirror.com/mirrors/electron/"
$env:ELECTRON_BUILDER_BINARIES_MIRROR = "https://npmmirror.com/mirrors/electron-builder-binaries/"
```

> **提示：** 以上配置也可以直接写入项目根目录的 `.npmrc` 文件中，取消对应行的注释即可。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 以开发模式启动 Electron 应用（支持 HMR 热更新） |
| `pnpm dev:p` | 并行运行各包的 `dev` 脚本，不包含根目录的编排脚本 |
| `pnpm build` | 构建所有声明了 `build` 的包，并由 Vite Task 缓存 |
| `pnpm pack:dev` | 构建并打包 Electron 应用（开发环境） |
| `pnpm pack:prod` | 构建并打包 Electron 应用（生产环境） |
| `pnpm lint` | 用 Oxlint 检查仓库 |
| `pnpm lint:fix` | 自动修复 Oxlint 问题 |
| `pnpm check` | 格式化、lint 和类型检查（`vp check`） |
| `pnpm typecheck` | 在声明了 `typecheck` 的包里运行 `tsc` / `vue-tsc` |
| `pnpm test` | 通过 `vp test` 运行 Vitest（仓库没有测试文件时也会通过） |
| `pnpm clean:cache` | 清除构建缓存 |
| `pnpm clean:lib` | 删除所有 `node_modules` 目录 |
| `pnpm reinstall` | 清除锁文件并重新安装所有依赖 |

`vp dev`、`vp build`、`vp test`、`vp lint` 是 Vite+ 内置命令，不会改走 `package.json` 脚本。要跑脚本，用 `vp run <name>` 或 `pnpm <name>`。

## 技术栈

| 分类 | 技术 |
| --- | --- |
| 桌面框架 | Electron 44.12.1 |
| 前端框架 | Vue 3 |
| 构建工具 | Vite+ 1.9（Vite 8.4 core） |
| 编程语言 | TypeScript 6 |
| Monorepo | pnpm Workspaces + Vite Task |
| 代码规范 | Oxlint 与 Oxfmt（`vp check`） |
| 应用打包 | electron-builder |
| 自动更新 | electron-updater |

Electron 44 自带 Chromium 152 和 Node 24。它不再发布 Windows ia32 和 Linux armv7l，并且需要 macOS 13 或更高版本。Windows 安装包目标只保留 x64。

TypeScript 停在 6.0.3。TypeScript 7 去掉了 JavaScript 编译器 API，而 `vue-tsc` 和 `vite-plugin-dts` 还依赖它。VitePress 1.6 仍用 Vite 5 构建；应用和库包使用 Vite+ core。

## 许可证

[MIT](./LICENSE)

## 作者

[buqiyuan](https://github.com/buqiyuan)
