// GitHub Pages serves main at /. Keep its entry point in sync with Vite.
import { cp, readdir, rm } from 'node:fs/promises'
const root = new URL('./', import.meta.url)
const built = new URL('dist/', root)
await rm(new URL('assets/', root), { recursive: true, force: true })
for (const name of await readdir(built)) {
  await cp(new URL(name, built), new URL(name, root), { recursive: true })
}
