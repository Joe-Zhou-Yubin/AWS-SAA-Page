import http from "node:http"
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const defaultOutput = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public")
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".xml": "application/xml",
}

export async function startPreview({
  directory = defaultOutput,
  port = 4173,
  basePath = "/",
} = {}) {
  const output = path.resolve(directory)
  const base = "/" + basePath.split("/").filter(Boolean).join("/") + (basePath === "/" ? "" : "/")
  const inside = (filename) => filename === output || filename.startsWith(output + path.sep)
  const server = http.createServer(async (request, response) => {
    try {
      if (!["GET", "HEAD"].includes(request.method)) {
        response.writeHead(405)
        response.end()
        return
      }
      const pathname = decodeURIComponent(new URL(request.url, "http://preview").pathname)
      if (!pathname.startsWith(base)) {
        response.writeHead(404)
        response.end()
        return
      }
      const target = path.resolve(output, pathname.slice(base.length))
      if (!inside(target)) {
        response.writeHead(404)
        response.end()
        return
      }
      for (const candidate of [target, target + ".html", path.join(target, "index.html")]) {
        if (!inside(candidate)) continue
        const stat = await fs.stat(candidate).catch(() => null)
        if (!stat?.isFile()) continue
        const body = await fs.readFile(candidate)
        response.writeHead(200, {
          "Content-Type": types[path.extname(candidate)] || "application/octet-stream",
          "Content-Length": body.length,
          "Cache-Control": "no-cache",
        })
        response.end(request.method === "HEAD" ? undefined : body)
        return
      }
      response.writeHead(404)
      response.end("Not found")
    } catch {
      response.writeHead(400)
      response.end("Invalid request")
    }
  })
  await new Promise((resolve, reject) => {
    server.once("error", reject)
    server.listen(port, "127.0.0.1", resolve)
  })
  return server
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173)
  const baseIndex = process.argv.indexOf("--base")
  const basePath = baseIndex < 0 ? "/" : process.argv[baseIndex + 1]
  const server = await startPreview({ port, basePath })
  console.log(`Preview: http://127.0.0.1:${port}${basePath}`)
  process.on("SIGINT", () => server.close(() => process.exit(0)))
}
