// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://mvaydev.github.io",
  base: "/portfolio",
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    host: true,
  },

  integrations: [icon()],
});
