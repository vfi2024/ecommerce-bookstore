import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // NOU (1)

export default defineConfig({
  plugins: [react(), tailwindcss()], // MODIFICAT (2)
});
