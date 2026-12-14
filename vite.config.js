import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: Object.fromEntries(['index.html', 'paginas/plan-estudios.html', 'paginas/infraestructura.html', 'paginas/docentes.html', 'paginas/vida-universitaria.html', 'paginas/aspirantes.html', 'paginas/contacto.html'].map(page => [page, resolve(import.meta.dirname, page)]))
    }
  }
});
