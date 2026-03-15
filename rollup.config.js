import typescript from "@rollup/plugin-typescript"
import { defineConfig } from "rollup"

const makeConfig = (input, output) => ({
  input,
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
    file: output,
    format: "es",
    paths: (id) => {
      if (id.startsWith("game") || id.startsWith("arena")) {
        return "/" + id
      }
    },
  },
  plugins: [typescript({ tsconfig: "./tsconfig.json" })],
})

const files = [
  ["src/main.ts", "dist/main.mjs"],
  ["src/bot.ts", "dist/bot/main.mjs"],
]
export default defineConfig(
  files.map(([input, output]) => makeConfig(input, output)),
)
