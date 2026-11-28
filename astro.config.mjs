// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import keystatic from "@keystatic/astro";
import react from "@astrojs/react";
import netlify from "@astrojs/netlify";

// https://astro.build/config
export default defineConfig({
    output: 'server',
    adapter: netlify(),
    integrations: [react(), keystatic()],
    // The 2026 event pages moved under /2026 once the event ended.
    redirects: {
        '/program': '/2026/program',
        '/speakers': '/2026/speakers',
        '/sponsors': '/2026/sponsors',
        '/registration': '/2026',
    },
    build: {
        format: 'directory'
    },
    vite: {
        plugins: [tailwindcss()],
        server: {
            fs: {
                strict: false
            }
        }
    },
});
