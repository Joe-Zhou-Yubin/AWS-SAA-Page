import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { prepareOffline } from "./prepare-offline.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const result = spawnSync(
  process.execPath,
  ["quartz/bootstrap-cli.mjs", "build", ...process.argv.slice(2)],
  {
    cwd: root,
    stdio: "inherit",
  },
)
if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status || 1)
const manifest = await prepareOffline(path.join(root, "public"))
console.log(
  `Offline bundle: ${manifest.files.length} files, ${(manifest.bytes / 1048576).toFixed(1)} MB, version ${manifest.version}`,
)
