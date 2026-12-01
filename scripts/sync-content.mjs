import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const hosting = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const rootNotes = ["00 - Index.md", "01 - Exam Overview.md", "CHEATSHEET.md", "TODO.md"]
const folders = [
  "Domain 1 - Secure Architectures",
  "Domain 2 - Resilient Architectures",
  "Domain 3 - High-Performing Architectures",
  "Domain 4 - Cost-Optimized Architectures",
  "Cross-Cutting",
  "Architectures",
  "Resources",
  "Quizzes",
]
const extensions = new Set([
  ".md",
  ".drawio",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".pdf",
])

// Export only public study content. Never copy vault configuration, keys, plugins,
// scratch input or local attempts to the published repository.
export function cleanQuizAttempts(source) {
  let fence = null
  return source
    .split(/\r?\n/)
    .map((line) => {
      if (!fence) {
        const open = /^( {0,3})(`{3,}|~{3,})(.*)$/.exec(line)
        if (open)
          fence = { marker: open[2][0], length: open[2].length, quiz: open[3].trim() === "quiz" }
        return line
      }
      const close = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(line)
      if (close && close[1][0] === fence.marker && close[1].length >= fence.length) {
        fence = null
        return line
      }
      if (!fence.quiz || fence.afterOptions) return line
      const option = /^( {0,3})\[([ crws])\]([ \t]+)(.*)$/.exec(line)
      if (!option) {
        if (fence.inOptions) fence.afterOptions = true
        return line
      }
      fence.inOptions = true
      return line.replace(
        /^( {0,3})\[([ crws])\]([ \t]+)(.*)$/,
        (_match, indent, state, gap, text) => {
          const pendingCorrect = state === "s" && text.startsWith("\u200D")
          const key = state === "c" || state === "r" || pendingCorrect
          return `${indent}[${key ? "c" : " "}]${gap}${pendingCorrect ? text.slice(1) : text}`
        },
      )
    })
    .join("\n")
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".") || entry.name === "input.md") return []
    const filename = path.join(directory, entry.name)
    if (entry.isDirectory()) return walk(filename)
    return entry.isFile() && extensions.has(path.extname(filename).toLowerCase()) ? [filename] : []
  })
}

export function syncContent(source, { check = false } = {}) {
  source = path.resolve(source)
  if (
    !fs.existsSync(path.join(source, "00 - Index.md")) ||
    !fs.existsSync(path.join(source, "Quizzes"))
  ) {
    throw new Error("Expected an Obsidian study vault containing 00 - Index.md and Quizzes")
  }
  const content = path.join(hosting, "content")
  const desired = new Map()
  const sourceFiles = rootNotes
    .filter((name) => fs.existsSync(path.join(source, name)))
    .map((name) => path.join(source, name))
  for (const folder of folders) {
    if (folder === "Resources") {
      // Publish the reference index, not third-party course PDFs or sample assets.
      const reference = path.join(source, folder, "Reference Sources.md")
      if (fs.existsSync(reference)) sourceFiles.push(reference)
    } else if (fs.existsSync(path.join(source, folder))) {
      sourceFiles.push(...walk(path.join(source, folder)))
    }
  }
  const practiceFiles = sourceFiles.filter((name) =>
    /^Practice Quiz \d+\.md$/.test(path.basename(name)),
  )
  if (
    practiceFiles.length !== 6 ||
    practiceFiles.some((name) => !/^Practice Quiz [1-6]\.md$/.test(path.basename(name)))
  ) {
    throw new Error("Expected exactly six practice quizzes, numbered 1 through 6")
  }
  const practiceTotal = practiceFiles.reduce(
    (total, filename) =>
      total + (fs.readFileSync(filename, "utf8").match(/^```quiz\s*$/gm) || []).length,
    0,
  )
  for (const filename of sourceFiles) {
    let relative = path.relative(source, filename)
    if (relative === "00 - Index.md") relative = "index.md"
    let data = fs.readFileSync(filename)
    if (path.extname(filename) === ".md") {
      let text = cleanQuizAttempts(data.toString("utf8")).replace(
        /\[\[00 - Index(?:\|([^\]]+))?\]\]/g,
        (_match, alias) => `[[index|${alias || "Study home"}]]`,
      )
      if (relative === "index.md") {
        text = text.replace(
          /^> Last synced:.*$/m,
          "> Study notes and interactive quizzes for AWS SAA-C03.",
        )
        text = text.replace(
          "## Exam Domains",
          `## Practice quizzes\n\nSix practice quizzes with **${practiceTotal} distinct questions**, plus focused domain and cross-domain quizzes. Check answers, review explanations, and save your progress in this browser.\n\n- [[Quizzes/Practice Quiz 1|Start Practice Quiz 1]]\n- [[Quizzes/00 - Quiz Index|Browse all quizzes]]\n\n## Exam Domains`,
        )
      }
      data = Buffer.from(text, "utf8")
    }
    desired.set(relative, data)
  }
  const changes = []
  for (const [relative, data] of desired) {
    const target = path.resolve(content, relative)
    if (!target.startsWith(content + path.sep)) throw new Error("Content target escaped the site")
    if (!fs.existsSync(target) || !fs.readFileSync(target).equals(data)) {
      changes.push(relative)
      if (!check) {
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.writeFileSync(target, data)
      }
    }
  }
  // Only prune files inside the explicitly managed public content scopes.
  const managed = rootNotes.map((name) =>
    path.join(content, name === "00 - Index.md" ? "index.md" : name),
  )
  for (const folder of folders)
    if (fs.existsSync(path.join(content, folder))) managed.push(...walk(path.join(content, folder)))
  for (const filename of managed) {
    if (!fs.existsSync(filename)) continue
    const relative = path.relative(content, filename)
    if (!desired.has(relative)) {
      const target = path.resolve(filename)
      if (!target.startsWith(content + path.sep)) throw new Error("Prune target escaped the site")
      changes.push(`remove ${relative}`)
      if (!check) fs.unlinkSync(target)
    }
  }
  return { changes, files: desired.size, practiceTotal }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sourceIndex = process.argv.indexOf("--source")
  const source = sourceIndex >= 0 ? process.argv[sourceIndex + 1] : path.resolve(hosting, "..")
  const check = process.argv.includes("--check")
  const result = syncContent(source, { check })
  console.log(
    `${check ? "Checked" : "Synced"} ${result.files} public files; six practice quizzes, ${result.practiceTotal} questions.`,
  )
  console.log(`${result.changes.length} ${check ? "pending changes" : "files updated"}.`)
  if (check && result.changes.length) {
    console.log(result.changes.join("\n"))
    process.exitCode = 1
  }
}
