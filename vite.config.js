import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vite treats unknown extensions as JS modules. .pdf is on its built-in
  // asset list but .docx is not, so importing a .docx made Rollup try to
  // parse the zip as JavaScript. This serves it as a file instead.
  assetsInclude: ['**/*.docx'],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, "./src"),
    },
  },
});
