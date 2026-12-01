import { test } from "node:test"
import assert from "node:assert/strict"
import { toHtml } from "hast-util-to-html"
import { parseQuiz } from "../../util/quiz"
import { renderQuiz } from "./quiz-render"

test("rendered questions have semantic, initially unselected controls and hidden explanations", () => {
  const html = toHtml(
    renderQuiz(
      parseQuiz("**Choose two**\n[r] Alpha\n[c] Beta\n[w] Gamma\n\nA **reason**."),
      1,
      "Quizzes/Test",
    ),
  )
  assert.match(html, /Select 2 answers/)
  assert.match(html, /type="checkbox"/)
  assert.doesNotMatch(html, / checked/)
  assert.match(html, /class="quiz-explanation" hidden/)
  assert.match(html, /<strong>reason<\/strong>/)
})

test("rendering escapes option markup and preserves JSON policy formatting", () => {
  const question =
    'Read this policy:\n{\n  "Action": "s3:GetObject"\n}\n[c] <script>alert(1)</script>\n[ ] Other'
  const html = toHtml(renderQuiz(parseQuiz(question), 1, "test"))
  assert.match(html, /language-json/)
  assert.match(html, /&#x3C;script>|&lt;script>/)
  assert.doesNotMatch(html, /<script>/)
})
