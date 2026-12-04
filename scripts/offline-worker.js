/* Generated with the complete release inventory by npm run build. */
const RELEASE = __OFFLINE_RELEASE__
const BASE = new URL("./", self.location.href)
const PREFIX = `aws-study-offline:${encodeURIComponent(BASE.pathname)}:`
const META = PREFIX + "metadata"
const POINTER = new URL("__offline_snapshot__", BASE).href
const COMPLETE = new URL("__offline_complete__", BASE).href
let operation = null
let abortDownload = null
let progress = null

self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()))

async function snapshot() {
  if (!(await caches.has(META))) return null
  const response = await (await caches.open(META)).match(POINTER)
  if (!response) return null
  const saved = await response.json()
  if (!saved.cache?.startsWith(PREFIX + "bundle-") || !(await caches.has(saved.cache))) return null
  const cache = await caches.open(saved.cache)
  if (!(await cache.match(COMPLETE)) || (await cache.keys()).length !== saved.files + 1) return null
  return saved
}

async function status() {
  const saved = await snapshot()
  return {
    installed: saved,
    available: RELEASE,
    busy: operation !== null,
    progress,
    updateAvailable: !!saved && saved.version !== RELEASE.version,
  }
}

function scopedURL(relative) {
  const url = new URL(relative, BASE)
  if (
    url.origin !== BASE.origin ||
    !url.pathname.startsWith(BASE.pathname) ||
    url.search ||
    url.hash
  ) {
    throw new Error("A download URL is outside this app")
  }
  return url
}

async function download(port) {
  if (operation) throw new Error("A download is already running. Wait for it to finish.")
  const controller = new AbortController()
  abortDownload = controller
  let cacheName = null
  const run = async () => {
    const response = await fetch(new URL("offline-manifest.json", BASE), {
      cache: "no-store",
      signal: controller.signal,
    })
    if (!response.ok) throw new Error("Could not load the download list. Reconnect and try again.")
    const manifest = await response.json()
    if (manifest.version !== RELEASE.version || manifest.files?.length !== RELEASE.files) {
      throw new Error("The site was updated. Reload this page and try the download again.")
    }
    const previous = await snapshot()
    if (previous?.version === manifest.version) return
    cacheName = PREFIX + "bundle-" + manifest.version
    await caches.delete(cacheName)
    const cache = await caches.open(cacheName)
    progress = { completed: 0, total: manifest.files.length, bytes: 0, totalBytes: manifest.bytes }
    port.postMessage({ type: "progress", progress })
    let next = 0
    let failure = null
    const task = async () => {
      try {
        while (next < manifest.files.length) {
          const file = manifest.files[next++]
          const canonical = scopedURL(file.path)
          const requestURL = new URL(canonical)
          requestURL.searchParams.set("offline-version", manifest.version)
          const result = await fetch(requestURL, { cache: "no-store", signal: controller.signal })
          const finalURL = result.url ? new URL(result.url) : canonical
          if (
            !result.ok ||
            finalURL.origin !== BASE.origin ||
            !finalURL.pathname.startsWith(BASE.pathname)
          ) {
            throw new Error(`Could not download ${file.path}. Please retry when connected.`)
          }
          const body = await result.arrayBuffer()
          const hash = Array.from(
            new Uint8Array(await crypto.subtle.digest("SHA-256", body)),
            (byte) => byte.toString(16).padStart(2, "0"),
          ).join("")
          if (body.byteLength !== file.bytes || hash !== file.sha256) {
            throw new Error("The site changed during the download. Reload and try again.")
          }
          const headers = new Headers(result.headers)
          headers.delete("content-encoding")
          headers.delete("content-length")
          await cache.put(canonical.href, new Response(body, { status: 200, headers }))
          progress.completed++
          progress.bytes += body.byteLength
          port.postMessage({ type: "progress", progress })
        }
      } catch (error) {
        failure ||= error
        controller.abort()
      }
    }
    await Promise.all(Array.from({ length: 4 }, task))
    if (failure) throw failure
    if (controller.signal.aborted) throw new Error("Download cancelled")
    const saved = {
      cache: cacheName,
      version: manifest.version,
      bytes: manifest.bytes,
      files: manifest.files.length,
    }
    await cache.put(COMPLETE, Response.json(saved))
    await (await caches.open(META)).put(POINTER, Response.json(saved))
    // Commit first. An interrupted update must leave the prior complete snapshot usable.
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX + "bundle-") && name !== cacheName)
        await caches.delete(name).catch(() => {})
    }
  }
  operation = run()
  try {
    await operation
  } catch (error) {
    if (cacheName) await caches.delete(cacheName)
    throw error
  } finally {
    operation = null
    abortDownload = null
    progress = null
  }
}

async function remove() {
  abortDownload?.abort()
  if (operation) await operation.catch(() => {})
  for (const name of await caches.keys()) if (name.startsWith(PREFIX)) await caches.delete(name)
}

self.addEventListener("message", (event) => {
  const port = event.ports[0]
  if (!port) return
  event.waitUntil(
    (async () => {
      try {
        if (event.data?.type === "DOWNLOAD") await download(port)
        else if (event.data?.type === "REMOVE") await remove()
        else if (event.data?.type === "CANCEL") abortDownload?.abort()
        else if (event.data?.type !== "STATUS") throw new Error("Unknown offline action")
        port.postMessage({ type: "result", status: await status() })
      } catch (error) {
        port.postMessage({
          type: "error",
          error:
            error.name === "AbortError"
              ? "Download cancelled. Your previous offline copy is unchanged."
              : error.message,
        })
      } finally {
        port.close()
      }
    })(),
  )
})

async function cachedResponse(request) {
  const saved = await snapshot()
  if (!saved) return null
  const url = new URL(request.url)
  url.search = ""
  url.hash = ""
  const candidates = [url.href]
  if (url.pathname.endsWith("/")) candidates.push(url.href + "index.html")
  else {
    candidates.push(url.href + ".html")
    candidates.push(url.href + "/index.html")
  }
  const cache = await caches.open(saved.cache)
  for (const candidate of candidates) {
    const match = await cache.match(candidate)
    if (match) return match
  }
  return null
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url)
  if (
    event.request.method !== "GET" ||
    url.origin !== BASE.origin ||
    !url.pathname.startsWith(BASE.pathname) ||
    [new URL("sw.js", BASE).pathname, new URL("offline-manifest.json", BASE).pathname].includes(
      url.pathname,
    )
  )
    return
  event.respondWith(
    (async () => {
      const cached = await cachedResponse(event.request)
      if (cached) return cached
      try {
        return await fetch(event.request)
      } catch {
        if (event.request.mode === "navigate") {
          return new Response(
            "<!doctype html><html lang='en'><meta name='viewport' content='width=device-width'><title>Offline</title><h1>This page is not saved offline</h1><p>Reconnect and use Offline access to download the complete notes and quizzes.</p></html>",
            { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
          )
        }
        return Response.error()
      }
    })(),
  )
})
