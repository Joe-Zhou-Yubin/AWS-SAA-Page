import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import vm from "node:vm"
import { createHash, webcrypto } from "node:crypto"
import os from "node:os"
import path from "node:path"
import { startPreview } from "./preview.mjs"

const base = "https://example.test/AWS-SAA-Page/"
const template = fs.readFileSync(new URL("./offline-worker.js", import.meta.url), "utf8")
const sha = (body) => createHash("sha256").update(body).digest("hex")

test("preview serves the complete app and clean URLs inside a GitHub Pages subpath", async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "offline-preview-"))
  fs.writeFileSync(path.join(directory, "index.html"), "Study home")
  fs.writeFileSync(path.join(directory, "Note.html"), "Study note")
  const server = await startPreview({ directory, port: 0, basePath: "/AWS-SAA-Page/" })
  try {
    const origin = `http://127.0.0.1:${server.address().port}`
    for (const [url, text] of [
      ["/AWS-SAA-Page/", "Study home"],
      ["/AWS-SAA-Page/Note?offline-version=v1", "Study note"],
      ["/AWS-SAA-Page/Note.html", "Study note"],
    ]) {
      const response = await fetch(origin + url)
      assert.equal(response.status, 200)
      assert.equal(response.redirected, false)
      assert.equal(await response.text(), text)
    }
    assert.equal((await fetch(origin + "/other-project/Note")).status, 404)
  } finally {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
    for (const name of ["index.html", "Note.html"]) fs.unlinkSync(path.join(directory, name))
    fs.rmdirSync(directory)
  }
})

class MemoryCache {
  values = new Map()
  async put(key, response) {
    this.values.set(String(key.url || key), response.clone())
  }
  async match(key) {
    return this.values.get(String(key.url || key))?.clone()
  }
  async keys() {
    return [...this.values.keys()]
  }
}
class CacheStorage {
  values = new Map()
  async open(name) {
    if (!this.values.has(name)) this.values.set(name, new MemoryCache())
    return this.values.get(name)
  }
  async has(name) {
    return this.values.has(name)
  }
  async keys() {
    return [...this.values.keys()]
  }
  async delete(name) {
    return this.values.delete(name)
  }
}

function harness(version = "v1", caches = new CacheStorage()) {
  const bodies = {
    "index.html": "Home " + version,
    "Quizzes/Practice-Quiz-1.html": "Quiz " + version,
    "notes/Never-Visited.html": "Unvisited " + version,
    "notes/index.html": "Folder " + version,
    "static/search.json": '{"search":"works"}',
  }
  const files = Object.entries(bodies).map(([path, body]) => ({
    path,
    bytes: Buffer.byteLength(body),
    sha256: sha(body),
  }))
  const manifest = { version, files, bytes: files.reduce((sum, file) => sum + file.bytes, 0) }
  let offline = false
  let corrupt = false
  const listeners = {}
  const fetch = async (input) => {
    if (offline) throw new TypeError("Network unavailable")
    const url = new URL(input.url || String(input))
    const relative = decodeURIComponent(url.pathname.slice(new URL(base).pathname.length))
    if (relative === "offline-manifest.json") return Response.json(manifest)
    const body = bodies[relative]
    return new Response(corrupt ? "corrupt" : body, {
      status: body ? 200 : 404,
      headers: { "Content-Type": relative.endsWith(".html") ? "text/html" : "application/json" },
    })
  }
  const context = vm.createContext({
    URL,
    Response,
    Headers,
    Uint8Array,
    AbortController,
    crypto: webcrypto,
    caches,
    fetch,
    self: {
      location: { href: base + "sw.js" },
      addEventListener: (name, fn) => {
        listeners[name] = fn
      },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
    },
  })
  vm.runInContext(
    template.replace(
      "__OFFLINE_RELEASE__",
      JSON.stringify({ version, files: files.length, bytes: manifest.bytes }),
    ),
    context,
  )
  async function message(type) {
    const messages = []
    let task
    listeners.message({
      data: { type },
      ports: [{ postMessage: (data) => messages.push(structuredClone(data)), close() {} }],
      waitUntil: (promise) => {
        task = promise
      },
    })
    await task
    return { result: messages.at(-1), messages }
  }
  async function request(relative) {
    let response
    listeners.fetch({
      request: { url: new URL(relative, base).href, method: "GET", mode: "navigate" },
      respondWith: (promise) => {
        response = promise
      },
    })
    return response
  }
  return {
    caches,
    manifest,
    message,
    request,
    setOffline: () => {
      offline = true
    },
    setCorrupt: () => {
      corrupt = true
    },
  }
}

test("complete download covers unvisited notes, clean URLs, query strings, folders and search data", async () => {
  const app = harness()
  assert.equal((await app.message("STATUS")).result.status.installed, null)
  const download = await app.message("DOWNLOAD")
  assert.equal(download.result.type, "result")
  assert.equal(download.result.status.installed.files, 5)
  assert.equal(
    download.messages.filter((message) => message.type === "progress").at(-1).progress.completed,
    5,
  )
  app.setOffline()
  for (const [route, expected] of [
    ["./", "Home v1"],
    ["Quizzes/Practice-Quiz-1?from=index", "Quiz v1"],
    ["notes/Never-Visited", "Unvisited v1"],
    ["notes/", "Folder v1"],
    ["static/search.json", '{"search":"works"}'],
  ]) {
    assert.equal(await (await app.request(route)).text(), expected)
  }
})

test("failed or tampered downloads never claim offline readiness", async () => {
  const app = harness()
  app.setCorrupt()
  const { result } = await app.message("DOWNLOAD")
  assert.equal(result.type, "error")
  assert.match(result.error, /changed during/)
  assert.equal((await app.message("STATUS")).result.status.installed, null)
  app.setOffline()
  assert.equal((await app.request("notes/Never-Visited")).status, 503)
})

test("interrupted updates preserve the previous snapshot until a new download commits", async () => {
  const old = harness()
  await old.message("DOWNLOAD")
  const brokenUpdate = harness("v2", old.caches)
  assert.equal((await brokenUpdate.message("STATUS")).result.status.updateAvailable, true)
  brokenUpdate.setCorrupt()
  assert.equal((await brokenUpdate.message("DOWNLOAD")).result.type, "error")
  brokenUpdate.setOffline()
  assert.equal(await (await brokenUpdate.request("Quizzes/Practice-Quiz-1")).text(), "Quiz v1")
  const update = harness("v2", old.caches)
  await update.message("DOWNLOAD")
  update.setOffline()
  assert.equal(await (await update.request("Quizzes/Practice-Quiz-1")).text(), "Quiz v2")
  assert.equal((await old.caches.keys()).filter((name) => name.includes("bundle-")).length, 1)
})

test("remove only clears this project scope, and missing cache entries invalidate readiness", async () => {
  const app = harness()
  await app.caches.open("another-github-project")
  const installed = (await app.message("DOWNLOAD")).result.status.installed
  const cache = await app.caches.open(installed.cache)
  cache.values.delete(base + "index.html")
  assert.equal((await app.message("STATUS")).result.status.installed, null)
  await app.message("REMOVE")
  assert.deepEqual(await app.caches.keys(), ["another-github-project"])
})

test("requests outside the GitHub Pages project and non-GET actions are never intercepted", async () => {
  const app = harness()
  assert.equal(await app.request("https://example.test/other-project/"), undefined)
  assert.equal(await app.request("https://external.test/"), undefined)
})
