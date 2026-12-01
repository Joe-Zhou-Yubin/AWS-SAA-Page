import { isCorrectAnswer, QuizAttempt, readAttempt } from "../../util/quiz"

document.addEventListener("nav", () => {
  const article = document.querySelector<HTMLElement>("article.popover-hint")
  const cards = Array.from(article?.querySelectorAll<HTMLElement>(".quiz-card") || [])
  const summary = article?.querySelector<HTMLElement>(".quiz-summary")
  if (!article || !summary || !cards.length || article.dataset.quizReady) return
  article.dataset.quizReady = "true"
  const controller = new AbortController()
  const signal = controller.signal
  window.addCleanup(() => {
    controller.abort()
    delete article.dataset.quizReady
  })

  const path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "")
  const storageKey = `aws-saa-quiz:v1:${path}`
  const states = new Map<string, QuizAttempt>()
  const inputs = (card: HTMLElement) =>
    Array.from(card.querySelectorAll<HTMLInputElement>(".quiz-options input"))
  const needed = (card: HTMLElement) => Number(card.dataset.needed)
  const correct = (card: HTMLElement) => card.dataset.correct!.split(",").map(Number)
  const stateFor = (card: HTMLElement) => states.get(card.dataset.quizId!)!
  const storageNote = summary.querySelector<HTMLElement>(".quiz-storage-note")!

  function load() {
    let saved: Record<string, unknown> = {}
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || "{}")
      if (value && typeof value === "object" && !Array.isArray(value)) saved = value
    } catch {
      storageNote.textContent =
        "Progress cannot be saved in this browser. You can still take the quiz."
    }
    for (const card of cards) {
      states.set(
        card.dataset.quizId!,
        readAttempt(saved[card.dataset.quizId!], inputs(card).length, needed(card)) || {
          selected: [],
          submitted: false,
        },
      )
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(states)))
    } catch {
      storageNote.textContent =
        "Progress cannot be saved in this browser. You can still take the quiz."
    }
  }

  function paintCard(card: HTMLElement) {
    const state = stateFor(card)
    const key = correct(card)
    const right = state.submitted && isCorrectAnswer(key, state.selected)
    card.classList.toggle("quiz-card-correct", right)
    card.classList.toggle("quiz-card-incorrect", state.submitted && !right)
    for (const input of inputs(card)) {
      const index = Number(input.value)
      const selected = state.selected.includes(index)
      const label = input.closest<HTMLElement>(".quiz-option")!
      input.checked = selected
      input.disabled =
        state.submitted || (needed(card) > 1 && state.selected.length === needed(card) && !selected)
      label.classList.toggle("quiz-option-selected", selected)
      label.classList.toggle("quiz-option-correct", state.submitted && key.includes(index))
      label.classList.toggle(
        "quiz-option-wrong",
        state.submitted && selected && !key.includes(index),
      )
      label.querySelector<HTMLElement>(".quiz-option-result")!.textContent = !state.submitted
        ? ""
        : key.includes(index)
          ? "Correct answer"
          : selected
            ? "Your answer: incorrect"
            : ""
    }
    const check = card.querySelector<HTMLButtonElement>(".quiz-check")!
    check.hidden = state.submitted
    check.disabled = state.selected.length !== needed(card)
    card.querySelector<HTMLButtonElement>(".quiz-retry")!.hidden = !state.submitted
    card.querySelector<HTMLElement>(".quiz-explanation")!.hidden = !state.submitted
    card.querySelector<HTMLElement>(".quiz-feedback")!.textContent = state.submitted
      ? right
        ? "Correct"
        : "Incorrect. Review the highlighted answers."
      : needed(card) === 1
        ? "Select an answer, then check it."
        : `${state.selected.length} / ${needed(card)} selected`
  }

  function paintSummary() {
    const answered = cards.filter((card) => stateFor(card).submitted)
    const right = answered.filter((card) =>
      isCorrectAnswer(correct(card), stateFor(card).selected),
    ).length
    summary!.hidden = false
    summary!.querySelector<HTMLElement>(".quiz-answered")!.textContent =
      `${answered.length} / ${cards.length} checked`
    summary!.querySelector<HTMLElement>(".quiz-score")!.textContent = answered.length
      ? `${right} correct (${Math.round((right / answered.length) * 100)}%)`
      : "No answers checked yet"
    summary!.querySelector<HTMLProgressElement>(".quiz-progress")!.value = answered.length
    summary!.querySelector<HTMLButtonElement>(".quiz-next")!.disabled =
      answered.length === cards.length
  }

  function render() {
    cards.forEach(paintCard)
    paintSummary()
  }

  load()
  render()
  for (const card of cards) {
    card.addEventListener(
      "change",
      () => {
        const state = stateFor(card)
        if (state.submitted) return
        state.selected = inputs(card)
          .filter((input) => input.checked)
          .map((input) => Number(input.value))
        paintCard(card)
        save()
      },
      { signal },
    )
    card.querySelector<HTMLButtonElement>(".quiz-check")!.addEventListener(
      "click",
      () => {
        const state = stateFor(card)
        if (state.submitted || state.selected.length !== needed(card)) return
        state.submitted = true
        paintCard(card)
        paintSummary()
        save()
      },
      { signal },
    )
    card.querySelector<HTMLButtonElement>(".quiz-retry")!.addEventListener(
      "click",
      () => {
        states.set(card.dataset.quizId!, { selected: [], submitted: false })
        paintCard(card)
        paintSummary()
        save()
        inputs(card)[0]?.focus({ preventScroll: true })
      },
      { signal },
    )
  }
  summary.querySelector<HTMLButtonElement>(".quiz-next")!.addEventListener(
    "click",
    () => {
      const next = cards.find((card) => !stateFor(card).submitted)
      next?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      })
      inputs(next || cards[0])[0]?.focus({ preventScroll: true })
    },
    { signal },
  )
  summary.querySelector<HTMLButtonElement>(".quiz-reset")!.addEventListener(
    "click",
    () => {
      cards.forEach((card) => states.set(card.dataset.quizId!, { selected: [], submitted: false }))
      render()
      save()
    },
    { signal },
  )
  window.addEventListener(
    "storage",
    (event) => {
      if (event.key === storageKey || event.key === null) {
        load()
        render()
      }
    },
    { signal },
  )
})
