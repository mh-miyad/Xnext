import { defineConfig } from "vite";
import xnext from "xnext";

export default defineConfig({
  plugins: [xnext({ appDir: import.meta.dirname })],
});
