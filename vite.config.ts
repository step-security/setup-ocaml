import ultracite from "ultracite/oxfmt";
import core from "ultracite/oxlint/core";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: ultracite,
  lint: {
<<<<<<< 008ccdeef2d3ae8aec5e1cb18dd8b012df313133
    ignorePatterns: ["**/dist/**", ".github/workflows/**", ".pre-commit-config.yaml"],
=======
    env: core.env,
    extends: [core, vitest],
    ignorePatterns: core.ignorePatterns,
>>>>>>> 15dc59c2c0cf6efaf093814b3c0798c739982cec
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
<<<<<<< 008ccdeef2d3ae8aec5e1cb18dd8b012df313133
  fmt: {
    ignorePatterns: ["**/dist/**", ".github/workflows/**", ".pre-commit-config.yaml"],
  },
=======
>>>>>>> 15dc59c2c0cf6efaf093814b3c0798c739982cec
});
