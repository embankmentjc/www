import { readFileSync } from "node:fs"
import { resolve } from "node:path"

/** Pages that are tools, not content: no sections expected. */
export const EXCLUDED = new Set(["/og-test"])

/** Every page route in `src/App.tsx` (Node-only; for tests and `sync.test.tsx`). */
export const ROUTES: string[] = [...readFileSync(resolve(__dirname, "../../src/App.tsx"), "utf8").matchAll(/<Route path="([^"*]+)"/g)]
    .map(m => m[1])
    .filter(p => !EXCLUDED.has(p))
