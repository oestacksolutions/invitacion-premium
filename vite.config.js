import { defineConfig } from 'vite'

export default defineConfig({
  // Sin plugin: Vite transforma el JSX con el runtime automático de React.
  oxc: { jsx: { runtime: 'automatic' } },
  esbuild: { jsx: 'automatic' },
})
