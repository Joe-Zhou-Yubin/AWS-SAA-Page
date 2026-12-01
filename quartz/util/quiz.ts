export interface QuizOption {
  text: string
  correct: boolean
}

export interface Quiz {
  question: string
  options: QuizOption[]
  details: string
}

export interface QuizAttempt {
  selected: number[]
  submitted: boolean
}

export function parseQuiz(source: string): Quiz {
  const lines = source.split(/\r?\n/)
  const optionPattern = /^\[([ crws])\][ \t]+(.*)$/
  const first = lines.findIndex((line) => optionPattern.test(line))
  if (first < 1) throw new Error("A quiz needs a question followed by answer options")
  const options: QuizOption[] = []
  let end = first
  for (; end < lines.length; end++) {
    const match = optionPattern.exec(lines[end])
    if (!match) break
    const pendingCorrect = match[1] === "s" && match[2].startsWith("\u200D")
    options.push({
      text: pendingCorrect ? match[2].slice(1) : match[2],
      correct: match[1] === "c" || match[1] === "r" || pendingCorrect,
    })
  }
  if (options.length < 2 || !options.some((option) => option.correct)) {
    throw new Error("A quiz needs at least two options and a correct answer marked [c]")
  }
  return {
    question: lines.slice(0, first).join("\n").trim(),
    options,
    details: lines.slice(end).join("\n").trim(),
  }
}

export function quizHash(text: string): string {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619)
  return (hash >>> 0).toString(16)
}

// Include the key and options so edits invalidate obsolete saved attempts.
export function quizId(quiz: Quiz): string {
  return quizHash(JSON.stringify([quiz.question, quiz.options]))
}

export function optionOrder(quiz: Quiz): number[] {
  const order = quiz.options.map((_, index) => index)
  let seed = parseInt(quizId(quiz), 16)
  for (let i = order.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const j = Math.floor((seed / 4294967296) * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export function isCorrectAnswer(correct: number[], selected: number[]): boolean {
  return (
    correct.length > 0 &&
    selected.length === correct.length &&
    new Set(selected).size === selected.length &&
    correct.every((index) => selected.includes(index))
  )
}

export function readAttempt(
  value: unknown,
  optionCount: number,
  needed: number,
): QuizAttempt | null {
  if (!value || typeof value !== "object") return null
  const { selected, submitted } = value as Partial<QuizAttempt>
  if (
    !Array.isArray(selected) ||
    typeof submitted !== "boolean" ||
    selected.some((index) => !Number.isInteger(index) || index < 0 || index >= optionCount) ||
    new Set(selected).size !== selected.length ||
    selected.length > needed ||
    (submitted && selected.length !== needed)
  ) {
    return null
  }
  return { selected: [...selected], submitted }
}
