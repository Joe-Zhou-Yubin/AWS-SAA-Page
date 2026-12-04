# AWS SAA-C03 Study Site

Study notes, architecture examples, and interactive quizzes, built with [Quartz](https://quartz.jzhao.xyz/) and deployed to GitHub Pages.

## Content

The site includes six practice quizzes with 364 distinct questions, focused domain quizzes, a cross-domain quiz, and the current public study notes. Questions support one or several answers, explicit answer checking, explanations, scoring, per-question retry, and quiz reset. Attempts are saved in the visitor's browser and survive Quartz page navigation and reloads.

The Obsidian vault is the source of truth. From this checkout inside the vault:

```sh
npm run sync:content
npm run sync:content -- --check
```

For a standalone checkout, pass `--source /path/to/AWS` to either command. The sync command copies only the public study folders and root study notes, normalizes quiz markers to unanswered `[c]` / `[ ]` states, updates the study homepage, and removes obsolete files within those managed content scopes. The reference index is included, while bundled course PDFs and sample assets are excluded. It never modifies source notes or imports vault settings, plugins, scratch input, or private attempt state.

## Development

```sh
npm ci
npm run test:quiz
npx tsc --noEmit
npm run test:offline
npm run build
npm run preview
```

Pushing to `main` runs type, quiz and offline-download checks, builds the committed `content/`, and deploys the `public/` output through `.github/workflows/deploy.yml`. GitHub Actions does not need access to the parent Obsidian vault.

## Offline use

Open **Offline access** on any page and choose **Download for offline use**. The panel shows the complete download size and progress. Once it reports ready, all published pages, quizzes, search data, fonts, math styling and diagram code are available without a connection, including pages that have never been visited. Quiz attempts continue to save in local storage. The web app manifest also allows installation in browsers that support it.

Use **Check for updates** while online to download a newer version. The previous complete copy stays usable until its replacement has been downloaded and verified; failed or cancelled downloads never count as ready. Reload after an update to use its new scripts. **Remove offline copy** deletes only this project's downloaded files and does not clear quiz progress. External websites and analytics are not part of the offline download. Browser storage can be cleared or evicted, even though the download requests persistent storage where available.

Always use `npm run build` for publishing and offline testing: its post-build step bundles Mermaid locally, copies KaTeX and its fonts, rewrites local font URLs, inventories every generated file with a SHA-256 digest, and emits `sw.js`, `offline-manifest.json`, and `manifest.webmanifest`. A bare `quartz build` does not produce the complete offline app. The service worker is scoped to the site directory, including on GitHub Pages under `/AWS-SAA-Page/`, and cannot clear another project's caches.

The quiz transformer is in `quartz/plugins/transformers/quiz.ts`; its browser behavior and styles are in `quartz/components/scripts/quiz.inline.ts` and `quartz/components/styles/quiz.scss`. The site remains a static site; answer keys are included in the page source for self-study, so it is not intended for secure examinations.
