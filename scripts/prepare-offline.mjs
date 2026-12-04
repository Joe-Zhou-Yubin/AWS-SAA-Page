import fs from "node:fs/promises"
import path from "node:path"
import { createHash } from "node:crypto"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import { build } from "esbuild"
import sharp from "sharp"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const require = createRequire(import.meta.url)
const digest = (data) => createHash("sha256").update(data).digest("hex")

export async function outputFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true })
  const files = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith("."))
      .map(async (entry) => {
        const filename = path.join(directory, entry.name)
        return entry.isDirectory() ? outputFiles(filename) : entry.isFile() ? [filename] : []
      }),
  )
  return files.flat().sort()
}

export async function prepareOffline(output) {
  const katex = path.dirname(require.resolve("katex/package.json"))
  await fs.mkdir(path.join(output, "static/katex"), { recursive: true })
  await fs.cp(path.join(katex, "dist/fonts"), path.join(output, "static/katex/fonts"), {
    recursive: true,
  })
  await fs.copyFile(
    path.join(katex, "dist/katex.min.css"),
    path.join(output, "static/katex/katex.min.css"),
  )
  await fs.copyFile(
    path.join(katex, "dist/contrib/copy-tex.min.js"),
    path.join(output, "static/katex/copy-tex.min.js"),
  )
  await build({
    entryPoints: { mermaid: require.resolve("mermaid") },
    outdir: path.join(output, "static/mermaid"),
    bundle: true,
    splitting: true,
    format: "esm",
    platform: "browser",
    minify: true,
    chunkNames: "chunks/[name]-[hash]",
    logLevel: "warning",
  })
  for (const filename of await outputFiles(output)) {
    if (filename.endsWith(".html")) {
      const relative =
        path.relative(path.dirname(filename), output).split(path.sep).join("/") || "."
      let html = await fs.readFile(filename, "utf8")
      html = html
        .replaceAll(
          "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css",
          `${relative}/static/katex/katex.min.css`,
        )
        .replaceAll(
          "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/copy-tex.min.js",
          `${relative}/static/katex/copy-tex.min.js`,
        )
      await fs.writeFile(filename, html)
    } else if (filename === path.join(output, "index.css")) {
      const css = await fs.readFile(filename, "utf8")
      await fs.writeFile(
        filename,
        css.replace(/https:\/\/[^\s)"']+\/static\/fonts\//g, "./static/fonts/"),
      )
    }
  }
  await fs.mkdir(path.join(output, "static/offline"), { recursive: true })
  for (const size of [192, 512]) {
    await sharp(path.join(output, "static/icon.png"))
      .resize(size, size)
      .png()
      .toFile(path.join(output, `static/offline/icon-${size}.png`))
  }
  await fs.writeFile(
    path.join(output, "manifest.webmanifest"),
    JSON.stringify({
      name: "AWS SAA-C03 Notes and Quizzes",
      short_name: "AWS Study",
      start_url: "./",
      scope: "./",
      display: "standalone",
      background_color: "#faf8f8",
      theme_color: "#284b63",
      icons: [192, 512].map((size) => ({
        src: `static/offline/icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: "image/png",
      })),
    }),
  )
  const files = []
  for (const filename of await outputFiles(output)) {
    const relative = path.relative(output, filename).split(path.sep).join("/")
    if (["sw.js", "offline-manifest.json"].includes(relative)) continue
    const data = await fs.readFile(filename)
    files.push({ path: relative, bytes: data.length, sha256: digest(data) })
  }
  const version = digest(JSON.stringify(files)).slice(0, 20)
  const manifest = { version, bytes: files.reduce((sum, file) => sum + file.bytes, 0), files }
  await fs.writeFile(path.join(output, "offline-manifest.json"), JSON.stringify(manifest))
  const template = await fs.readFile(path.join(root, "scripts/offline-worker.js"), "utf8")
  const worker = template.replace(
    "__OFFLINE_RELEASE__",
    JSON.stringify({ version, bytes: manifest.bytes, files: files.length }),
  )
  await fs.writeFile(path.join(output, "sw.js"), worker)
  return manifest
}
