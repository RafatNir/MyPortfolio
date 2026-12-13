import { defineConfig } from "vitest/config";

export default defineConfig({
  // CRA keeps JSX inside .js files, so tell esbuild to treat them as JSX
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.jsx?$/,
    exclude: [],
    jsx: "automatic",
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/vitest.setup.js",
    css: false,
    include: ["src/**/*.test.{js,jsx}"],
  },
});