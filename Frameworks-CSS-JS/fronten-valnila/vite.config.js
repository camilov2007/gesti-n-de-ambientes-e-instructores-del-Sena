import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({plugins:[tailwindcss()],build:{rollupOptions:{input:{inicio:resolve(import.meta.dirname,'index.html'), ...Object.fromEntries(['asignacion','consulta-cursos','detalle-curso','disponibilidad','municipios','login'].map(n=>[n,resolve(import.meta.dirname,`src/views/es/${n}.html`)]))}}}});
