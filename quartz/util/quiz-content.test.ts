import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { unified } from "unified"
import remarkParse from "remark-parse"
import { visit } from "unist-util-visit"
import { parseQuiz } from "./quiz"

test("published practice content contains the six deduplicated quizzes with intact answer keys", () => {
  const directory = path.resolve("content/Quizzes")
  const files = fs
    .readdirSync(directory)
    .filter((name) => /^Practice Quiz.*\.md$/.test(name))
    .sort()
  assert.deepEqual(
    files,
    Array.from({ length: 6 }, (_, i) => `Practice Quiz ${i + 1}.md`),
  )
  const index = fs.readFileSync(path.join(directory, "00 - Quiz Index.md"), "utf8")
  const seen = new Set<string>()
  let total = 0
  for (const [i, filename] of files.entries()) {
    const source = fs.readFileSync(path.join(directory, filename), "utf8")
    const tree = unified().use(remarkParse).parse(source)
    let count = 0
    visit(tree, "code", (node) => {
      if (node.lang !== "quiz") return
      const quiz = parseQuiz(node.value)
      const key = quiz.question
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
      assert.equal(seen.has(key), false, `Duplicate question in ${filename}`)
      seen.add(key)
      assert.ok(quiz.details, `Missing explanation in ${filename}`)
      const match = /select (two|three|\d+)/i.exec(quiz.question)
      const expected = match ? { two: 2, three: 3 }[match[1].toLowerCase()] || Number(match[1]) : 1
      assert.equal(quiz.options.filter((option) => option.correct).length, expected)
      assert.doesNotMatch(
        node.value,
        /^\[[rws]\] /m,
        "Published quizzes must not contain local attempts",
      )
      count++
    })
    assert.ok(index.includes(`[[Practice Quiz ${i + 1}]] — ${count} questions`))
    total += count
  }
  assert.equal(total, 364)
  assert.ok(index.includes(`**${total} distinct questions**`))
})
