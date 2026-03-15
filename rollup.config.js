import typescript from "@rollup/plugin-typescript"

export default {
  input: "src/main.ts",
  external: [
    "game",
    "game/prototypes",
    "game/constants",
    "game/utils",
    "game/path-finder",
    "game/visual",
    "arena",
  ],
  output: {
    file: "dist/main.mjs",
    format: "es",
    paths: (id) => {
      if (id.startsWith("game") || id.startsWith("arena")) {
        return "/" + id
      }
    },
  },
  plugins: [typescript({ tsconfig: "./tsconfig.json" })],
}
