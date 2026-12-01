import { test } from "node:test"
import assert from "node:assert/strict"
import { cleanQuizAttempts } from "./sync-content.mjs"

test("public quiz exports preserve correct keys and remove all private attempts", () => {
  const source = "```quiz\nChoose two\n[r] Alpha\n[s] \u200DBeta\n[w] Gamma\n[s] Delta\n```"
  assert.equal(
    cleanQuizAttempts(source),
    "```quiz\nChoose two\n[c] Alpha\n[c] Beta\n[ ] Gamma\n[ ] Delta\n```",
  )
  assert.equal(cleanQuizAttempts(cleanQuizAttempts(source)), cleanQuizAttempts(source))
})

test("export leaves other code fences and prose alone", () => {
  const source = "[r] prose\n````md\n```quiz\n[r] example\n```\n````\n~~~quiz\nQ\n[r] right\n~~~"
  assert.equal(cleanQuizAttempts(source), source.replace("[r] right", "[c] right"))
})

test("explanation examples are not rewritten as attempt markers", () => {
  const source = "```quiz\nQuestion\n[r] Right\n[w] Wrong\n\n[w] An explanation example\n```"
  assert.equal(
    cleanQuizAttempts(source),
    source.replace("[r] Right", "[c] Right").replace("[w] Wrong", "[ ] Wrong"),
  )
})
