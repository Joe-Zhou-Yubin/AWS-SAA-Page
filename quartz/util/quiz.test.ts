import { test } from "node:test"
import assert from "node:assert/strict"
import { isCorrectAnswer, optionOrder, parseQuiz, quizId, readAttempt } from "./quiz"

test("quiz parser recovers keys from selected and pending options without leaking selections", () => {
  const quiz = parseQuiz(
    "Choose two\r\n[r] Alpha\r\n[s] \u200DBeta\r\n[w] Gamma\r\n\r\nExplanation",
  )
  assert.deepEqual(quiz.options, [
    { text: "Alpha", correct: true },
    { text: "Beta", correct: true },
    { text: "Gamma", correct: false },
  ])
  assert.equal(quiz.details, "Explanation")
  assert.equal(quizId(quiz), quizId(parseQuiz("Choose two\n[c] Alpha\n[c] Beta\n[ ] Gamma")))
})

test("parser keeps duplicate text and ignores option-like explanation lines", () => {
  const quiz = parseQuiz("Question\n[ ] Same\n[c] Same\n\n[w] Example")
  assert.equal(quiz.options.length, 2)
  assert.equal(quiz.details, "[w] Example")
  assert.throws(() => parseQuiz("Question\n[ ] A\n[ ] B"))
})

test("grading requires exactly the correct set, without duplicate or extra selections", () => {
  assert.equal(isCorrectAnswer([0, 2], [2, 0]), true)
  for (const selected of [[], [0], [0, 1], [0, 0], [0, 2, 3]])
    assert.equal(isCorrectAnswer([0, 2], selected), false)
})

test("saved progress validation rejects malformed, incomplete or obsolete answers", () => {
  assert.deepEqual(readAttempt({ selected: [0], submitted: false }, 4, 2), {
    selected: [0],
    submitted: false,
  })
  for (const value of [
    null,
    {},
    { selected: [0, 0], submitted: false },
    { selected: [4], submitted: false },
    { selected: [0], submitted: true },
    { selected: [0, 1, 2], submitted: false },
  ])
    assert.equal(readAttempt(value, 4, 2), null)
})

test("shuffle is stable and complete, and content changes invalidate old progress", () => {
  const quiz = parseQuiz("Q\n[c] Alpha\n[ ] Beta\n[ ] Gamma\n[ ] Delta")
  assert.deepEqual(optionOrder(quiz), optionOrder(quiz))
  assert.deepEqual(optionOrder(quiz).sort(), [0, 1, 2, 3])
  const changed = parseQuiz("Q\n[ ] Alpha\n[c] Beta\n[ ] Gamma\n[ ] Delta")
  assert.notEqual(quizId(quiz), quizId(changed))
})
