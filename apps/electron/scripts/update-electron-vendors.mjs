/**
 * 在 Electron 进程里读取运行时版本，并写成 Vite 的编译目标。
 *
 * 必须用 Electron 自带的 Node 与 Chromium，而不是开发机的 Node。
 * 以前用 V8 版本号拼接，只是碰巧和 Chromium 主版本对齐，Electron 升级后会漂。
 *
 * @example
 * ELECTRON_RUN_AS_NODE=1 electron scripts/update-electron-vendors.mjs
 */
import { writeFileSync } from 'node:fs'
import path from 'node:path'

const electronRelease = process.versions

if (!electronRelease.chrome) {
  throw new Error('process.versions.chrome 不存在。请用 Electron 可执行文件运行此脚本，不要用系统 Node。')
}

const node = electronRelease.node.split('.')[0]
const chrome = electronRelease.chrome.split('.')[0]

const browserslistrcPath = path.resolve(import.meta.dirname, '../../web', '.browserslistrc')

writeFileSync(
  path.join(import.meta.dirname, '../.electron-vendors.cache.json'),
  `{ "chrome": "${chrome}", "node": "${node}" }\n`,
)
writeFileSync(browserslistrcPath, `Chrome ${chrome}\n`, 'utf8')
