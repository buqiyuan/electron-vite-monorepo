import { join } from 'node:path'
import dts from 'vite-plugin-dts'
// vite-plus 不导出 UserConfig，类型增强必须继续挂在上游 vite 模块上。
// oxlint-disable-next-line vite-plus/prefer-vite-plus-imports
import type { UserConfig } from 'vite'
import { chrome } from '../electron/.electron-vendors.cache.json'

const PACKAGE_ROOT = __dirname
const PROJECT_ROOT = join(PACKAGE_ROOT, '../..')

const config: UserConfig = {
  mode: process.env.MODE,
  root: PACKAGE_ROOT,
  envDir: PROJECT_ROOT,
  build: {
    ssr: true,
    sourcemap: 'inline',
    target: `chrome${chrome}`,
    outDir: 'dist',
    assetsDir: '.',
    minify: process.env.MODE !== 'development',
    lib: {
      entry: ['src/index.ts', 'src/ipcMain.ts'],
      formats: ['cjs'],
    },
    rollupOptions: {
      external: ['electron'],
      output: {
        // 预加载脚本按 CommonJS 产物加载，扩展名必须是 .cjs。
        entryFileNames: '[name].cjs',
      },
    },
    emptyOutDir: true,
    reportCompressedSize: false,
  },

  plugins: [dts()],
}

export default config
