import ultracite from "ultracite/oxfmt";
import core from "ultracite/oxlint/core";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: ultracite,
  lint: {
<<<<<<< 060efbd863e0aa27d98f4902a33afd417cf4bb3d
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
<<<<<<< 060efbd863e0aa27d98f4902a33afd417cf4bb3d
  fmt: {
    ignorePatterns: ["**/dist/**", ".github/workflows/**", ".pre-commit-config.yaml"],
  },
=======
>>>>>>> 15dc59c2c0cf6efaf093814b3c0798c739982cec
});
