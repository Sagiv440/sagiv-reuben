import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative paths work both on a custom domain and on github.io/sagiv-reuben/
  base: "./"
});
