import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: {
    // tsconfig의 "@/*" 별칭과 맞춘다.
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
})
