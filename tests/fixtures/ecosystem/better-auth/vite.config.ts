import { defineConfig } from "vite";
import xnext from "xnext";

export default defineConfig({
  plugins: [xnext()],
  ssr: {
    // Force better-auth through Vite's transform pipeline so our next/* aliases
    // work when better-auth/next-js does import("next/headers")
    noExternal: ["better-auth"],
  },
});
