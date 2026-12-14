import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://компьютерщик.бел",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
