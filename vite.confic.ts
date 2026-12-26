import { defineConfig } from 'vite';
import { resolve } from 'node:path';


export default defineConfig({
  base: "/project",
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'memory-home.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
       },
    },
  },
});