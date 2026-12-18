import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    checker({
      typescript: {
        root: import.meta.dirname
      }
    })
  ],
  root: 'src/ui',
  base: './',
  build: {
    outDir: '../../dist/ui',
    sourcemap: mode === 'development',
    minify: mode !== 'development',
    emptyOutDir: true
  }
}));
