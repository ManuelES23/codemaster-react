import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Pide por adelantado los dos pesos de letra que más se ven al abrir, para que
// el texto no cambie de tamaño cuando la página ya está dibujada.
const precargarLetra = () => ({
  name: 'precargar-letra',
  transformIndexHtml: {
    order: 'post',
    handler: (_html, { bundle }) =>
      Object.keys(bundle ?? {})
        .filter((archivo) => /poppins-latin-(400|700)-normal.*\.woff2$/.test(archivo))
        .map((archivo) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${archivo}`, crossorigin: true },
          injectTo: 'head',
        })),
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), precargarLetra()],
})
