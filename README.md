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
npx quartz build --serve
```

Pushing to `main` runs the quiz tests, builds the committed `content/`, and deploys the `public/` output through `.github/workflows/deploy.yml`. GitHub Actions does not need access to the parent Obsidian vault.

The quiz transformer is in `quartz/plugins/transformers/quiz.ts`; its browser behavior and styles are in `quartz/components/scripts/quiz.inline.ts` and `quartz/components/styles/quiz.scss`. The site remains a static site; answer keys are included in the page source for self-study, so it is not intended for secure examinations.
