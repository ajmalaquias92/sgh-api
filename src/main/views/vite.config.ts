import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  devtools: {
    apply: "serve",
  },
  server: {
    port: 5173,
  },
  plugins: [react(), tailwindcss()],
});
