import { defineConfig } from "vite";
import xnext from "xnext";

export default defineConfig({
  plugins: [xnext()],
  ssr: {
    // Force nuqs through Vite's transform pipeline so our next/* aliases work
    noExternal: ["nuqs"],
  },
});
