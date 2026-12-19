import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      onwarn(warning, warn) {
        // The gallery runs entirely in the browser. Library output uses tsc
        // separately and retains its React client boundaries.
        if (
          warning.code === "MODULE_LEVEL_DIRECTIVE" &&
          warning.message.includes("use client")
        ) return;
        warn(warning);
      },
    },
  },
});
