import { defineConfig } from 'vite'

// Note: @vitejs/plugin-react caused an ESM/CJS loading error in some setups.
// To avoid dependency conflicts while keeping the dev server working,
// run without the plugin. Fast refresh is a nicety but not required for demo.
export default defineConfig({
  server: { port: 5173 },
})
