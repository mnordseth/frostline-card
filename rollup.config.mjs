import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

const dev = !!process.env.ROLLUP_WATCH;

export default {
  input: "src/frostline-card.ts",
  output: {
    file: "dist/frostline-card.js",
    format: "es",
    sourcemap: dev,
    inlineDynamicImports: true,
  },
  plugins: [
    resolve(),
    typescript({ sourceMap: dev }),
    !dev && terser({ format: { comments: false } }),
  ],
};
