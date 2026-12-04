import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { pathToRoot } from "../util/path"
import styles from "./styles/offline.scss"
// @ts-ignore: Quartz compiles inline browser scripts.
import script from "./scripts/offline.inline"

const Offline: QuartzComponent = ({ fileData }) => (
  <details class="offline-panel" data-offline-panel data-offline-root={pathToRoot(fileData.slug!)}>
    <summary>
      Offline access <span class="offline-badge">Checking availability</span>
    </summary>
    <p>Save all notes, quizzes, search, and diagrams in this browser.</p>
    <p class="offline-message" role="status" aria-live="polite">
      Connecting to offline storage…
    </p>
    <progress class="offline-progress" aria-label="Offline download progress" hidden />
    <div class="offline-actions">
      <button type="button" class="offline-download" disabled>
        Download for offline use
      </button>
      <button type="button" class="offline-cancel" hidden>
        Cancel download
      </button>
      <button type="button" class="offline-remove" hidden>
        Remove offline copy
      </button>
      <button type="button" class="offline-reload" hidden>
        Reload updated app
      </button>
    </div>
    <p class="offline-help">
      External websites still need internet. Clearing site data removes the download. Removing this
      offline copy keeps your quiz progress.
    </p>
    <noscript>Enable JavaScript to download the offline app.</noscript>
  </details>
)
Offline.css = styles
Offline.afterDOMLoaded = script
export default (() => Offline) satisfies QuartzComponentConstructor
