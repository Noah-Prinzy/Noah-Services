// Built on Windows, Next.js writes a page's preload files into folders
// (`__next.about/__PAGE__.txt`), but the browser asks for dotted names
// (`__next.about.__PAGE__.txt`). This gives them the names that are asked for.
// On Linux and macOS there is nothing to rename.
import { readdirSync, renameSync, rmdirSync } from "node:fs"
import { join, relative, sep } from "node:path"

let renamed = 0
for (const entry of readdirSync("out", {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isDirectory() || !entry.name.startsWith("__next.")) continue
  const folder = join(entry.parentPath, entry.name)
  for (const file of readdirSync(folder, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!file.isFile()) continue
    const from = join(file.parentPath, file.name)
    const name = relative(entry.parentPath, from).split(sep).join(".")
    renameSync(from, join(entry.parentPath, name))
    renamed++
  }
  // Fails if anything is left inside, so no file can be lost.
  for (const d of readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => join(d.parentPath, d.name))
    .sort((a, b) => b.length - a.length))
    rmdirSync(d)
  rmdirSync(folder)
}
console.log(`Preload files renamed: ${renamed}`)
