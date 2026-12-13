import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
import { fileURLToPath, URL } from 'node:url'

const config = defineConfig({
  plugins: [

    nitro({ rollupConfig: { external: [/^@sentry\//] } }),

    tsconfigPaths({ projects: ['./tsconfig.json'] }),

    tailwindcss(),

    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        // Installer files live on the server, not in the build (see src/constants/downloads.ts).
        filter: ({ path }) => !path.startsWith('/installers/'),
      },
    }),

    viteReact(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

export default config
