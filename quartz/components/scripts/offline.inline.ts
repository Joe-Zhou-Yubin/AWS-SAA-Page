interface DownloadProgress {
  completed: number
  total: number
  bytes: number
  totalBytes: number
}
interface OfflineStatus {
  installed: { version: string; bytes: number; files: number } | null
  available: { version: string; bytes: number; files: number }
  busy: boolean
  progress: DownloadProgress | null
  updateAvailable: boolean
}

let panel: HTMLElement | null = null
let registration: Promise<ServiceWorkerRegistration> | null = null
let currentStatus: OfflineStatus | null = null
let pending = false
let message = ""
let reloadAvailable = false
let timer: ReturnType<typeof setTimeout> | null = null

const megabytes = (bytes: number) => `${(bytes / 1048576).toFixed(1)} MB`

function paint() {
  if (!panel) return
  const status = currentStatus
  const busy = pending || !!status?.busy
  panel.querySelector<HTMLElement>(".offline-badge")!.textContent = status?.busy
    ? "Downloading"
    : status?.installed
      ? status.updateAvailable
        ? "Update available"
        : "Saved for offline use"
      : "Not downloaded"
  panel.querySelector<HTMLElement>(".offline-message")!.textContent =
    message ||
    (status?.progress
      ? `Downloading ${status.progress.completed} / ${status.progress.total} files (${megabytes(status.progress.bytes)}).`
      : status?.installed
        ? `Ready offline: ${status.installed.files} files, ${megabytes(status.installed.bytes)}.`
        : status
          ? `Complete download: ${status.available.files} files, ${megabytes(status.available.bytes)}.`
          : "Checking offline storage…")
  const download = panel.querySelector<HTMLButtonElement>(".offline-download")!
  download.disabled = busy || !status || (!navigator.onLine && !status.installed)
  download.textContent = status?.installed
    ? status.updateAvailable
      ? "Update offline copy"
      : "Check for updates"
    : "Download for offline use"
  panel.querySelector<HTMLButtonElement>(".offline-remove")!.hidden = !status?.installed || busy
  panel.querySelector<HTMLButtonElement>(".offline-cancel")!.hidden = !status?.busy
  panel.querySelector<HTMLButtonElement>(".offline-reload")!.hidden = !reloadAvailable
  const progress = panel.querySelector<HTMLProgressElement>(".offline-progress")!
  progress.hidden = !status?.progress
  progress.max = status?.progress?.total || 1
  progress.value = status?.progress?.completed || 0
  panel.setAttribute("aria-busy", String(busy))
}

async function getRegistration(): Promise<ServiceWorkerRegistration> {
  if (!panel) throw new Error("Offline controls are unavailable")
  const base = new URL(`${panel.dataset.offlineRoot}/`, location.href)
  if (!registration) {
    registration = (async () => {
      const existing = await navigator.serviceWorker.getRegistration(base.href)
      const worker =
        existing?.scope === base.href
          ? existing
          : await navigator.serviceWorker.register(new URL("sw.js", base), {
              scope: base.pathname,
              updateViaCache: "none",
            })
      if (!worker.active) {
        await new Promise<void>((resolve, reject) => {
          const installing = worker.installing || worker.waiting
          if (!installing)
            return reject(new Error("Offline support could not start. Please reload."))
          const timeout = setTimeout(
            () => reject(new Error("Offline support took too long to start. Reload and retry.")),
            15000,
          )
          const check = () => {
            if (installing.state === "activated") {
              clearTimeout(timeout)
              resolve()
            } else if (installing.state === "redundant") {
              clearTimeout(timeout)
              reject(new Error("Offline support could not start. Please reload."))
            }
          }
          installing.addEventListener("statechange", check)
          check()
        })
      }
      return worker
    })().catch((error) => {
      registration = null
      throw error
    })
  }
  return registration
}

async function send(type: "STATUS" | "DOWNLOAD" | "REMOVE" | "CANCEL"): Promise<OfflineStatus> {
  const worker = await getRegistration()
  if (!worker.active) throw new Error("Offline support is not ready. Reload and retry.")
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel()
    const timeout = setTimeout(
      () => {
        channel.port1.close()
        reject(new Error("Offline storage did not respond. Reload and retry."))
      },
      type === "DOWNLOAD" ? 300000 : 15000,
    )
    channel.port1.onmessage = (event) => {
      if (event.data?.type === "progress") {
        if (currentStatus) {
          currentStatus.busy = true
          currentStatus.progress = event.data.progress
        }
        paint()
      } else {
        clearTimeout(timeout)
        channel.port1.close()
        if (event.data?.type === "error") reject(new Error(event.data.error))
        else resolve(event.data.status)
      }
    }
    worker.active!.postMessage({ type }, [channel.port2])
  })
}

async function refresh() {
  try {
    currentStatus = await send("STATUS")
  } catch (error) {
    message = (error as Error).message
  }
  paint()
  if (currentStatus?.busy) timer = setTimeout(refresh, 1000)
}

async function action(kind: "DOWNLOAD" | "REMOVE" | "CANCEL") {
  if (pending && kind !== "CANCEL") return
  pending = true
  message = ""
  paint()
  try {
    if (kind === "DOWNLOAD") {
      if (!navigator.onLine)
        throw new Error(
          "Reconnect to download the app or check for updates. Your saved copy still works offline.",
        )
      const worker = await getRegistration()
      if (currentStatus?.installed) {
        let timeout: ReturnType<typeof setTimeout> | undefined
        try {
          await Promise.race([
            worker.update(),
            new Promise((_, reject) => {
              timeout = setTimeout(() => reject(new Error("Update check timed out")), 8000)
            }),
          ])
        } catch {
          throw new Error(
            "Could not check for updates. Reconnect and retry. Your saved copy is unchanged.",
          )
        } finally {
          if (timeout) clearTimeout(timeout)
        }
      }
      // update() can install a new worker. Allow activation before reading its release inventory.
      if (worker.installing) {
        await new Promise<void>((resolve, reject) => {
          const installing = worker.installing!
          const timeout = setTimeout(
            () => reject(new Error("Update activation timed out. Reload and retry.")),
            8000,
          )
          installing.addEventListener("statechange", () => {
            if (installing.state === "activated" || installing.state === "redundant") {
              clearTimeout(timeout)
              if (installing.state === "activated") resolve()
              else reject(new Error("The update could not start. Your saved copy is unchanged."))
            }
          })
        })
      }
      currentStatus = await send("STATUS")
      if (currentStatus.installed && !currentStatus.updateAvailable) {
        message = "Your offline copy is up to date."
      } else {
        const wasUpdate = !!currentStatus.installed
        try {
          void navigator.storage?.persist?.().catch(() => {})
        } catch {
          /* Browser policy can deny persistent storage. */
        }
        currentStatus = await send("DOWNLOAD")
        reloadAvailable = wasUpdate
        message = wasUpdate
          ? "The updated copy is saved. Reload to use it."
          : "Download complete. Notes, quizzes and search are ready offline."
      }
    } else {
      currentStatus = await send(kind)
      message =
        kind === "REMOVE"
          ? "Offline copy removed. Your quiz progress is unchanged."
          : "Download cancelled. Any previous offline copy is unchanged."
      if (kind === "REMOVE") reloadAvailable = false
    }
  } catch (error) {
    message = (error as Error).message
    try {
      currentStatus = await send("STATUS")
    } catch {
      /* Keep the explanatory error. */
    }
  } finally {
    pending = false
    paint()
  }
}

document.addEventListener("nav", () => {
  panel = document.querySelector<HTMLElement>(".center [data-offline-panel]")
  if (!panel) return
  if (!("serviceWorker" in navigator) || !("caches" in window) || !window.isSecureContext) {
    panel.querySelector<HTMLElement>(".offline-badge")!.textContent = "Unavailable"
    panel.querySelector<HTMLElement>(".offline-message")!.textContent =
      "Offline downloads need a supported browser over HTTPS. You can still use the site online."
    return
  }
  const controller = new AbortController()
  const options = { signal: controller.signal }
  window.addCleanup(() => {
    controller.abort()
    if (timer) clearTimeout(timer)
  })
  panel
    .querySelector<HTMLButtonElement>(".offline-download")!
    .addEventListener("click", () => action("DOWNLOAD"), options)
  panel
    .querySelector<HTMLButtonElement>(".offline-remove")!
    .addEventListener("click", () => action("REMOVE"), options)
  panel
    .querySelector<HTMLButtonElement>(".offline-cancel")!
    .addEventListener("click", () => action("CANCEL"), options)
  panel
    .querySelector<HTMLButtonElement>(".offline-reload")!
    .addEventListener("click", () => location.reload(), options)
  window.addEventListener(
    "online",
    () => {
      message = ""
      refresh()
    },
    options,
  )
  window.addEventListener(
    "offline",
    () => {
      message = ""
      refresh()
    },
    options,
  )
  refresh()
})
