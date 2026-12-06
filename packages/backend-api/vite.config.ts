// vite.config.js
import { resolve } from 'node:path'
import { defineConfig, lazyPlugins } from 'vite-plus'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      fileName: 'index',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['axios'],
    },
  },
  plugins: lazyPlugins(() => [dts({ bundleTypes: true })]),
})
