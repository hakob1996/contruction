import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* The website is served from https://hakob1996.github.io/contruction/ */
export default defineConfig({
  base: "/contruction/",
  plugins: [react()],
});
