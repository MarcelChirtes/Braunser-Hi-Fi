import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  base: "/Braunser-Hi-Fi/", // <-- IMPORTANT: repo name here
});
