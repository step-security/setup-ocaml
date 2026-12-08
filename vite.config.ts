import ultracite from "ultracite/oxfmt";
import core from "ultracite/oxlint/core";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ...ultracite,
    ignorePatterns: [
      ...(ultracite.ignorePatterns ?? []),
      "**/.github",
      ".pre-commit-config.yaml",
    ],
  },
  lint: {
    env: core.env,
    extends: [core, vitest],
    ignorePatterns: [
      ...(core.ignorePatterns ?? []),
      "**/.github",
      ".pre-commit-config.yaml",
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "eslint/func-style": "off",
      "eslint/no-eq-null": "off",
      "promise/prefer-catch": "off",
      "typescript/no-unsafe-assignment": "off",
      "typescript/no-unsafe-call": "off",
      "typescript/no-unsafe-member-access": "off",
      "typescript/no-unsafe-return": "off",
      "typescript/no-unsafe-type-assertion": "off",
      "typescript/prefer-nullish-coalescing": "off",
      "typescript/strict-boolean-expressions": "off",
      "unicorn/escape-case": "off",
    },
  },
});
