import type { Element, ElementContent, Properties, RootContent } from "hast"
import type { Root as MarkdownRoot } from "mdast"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import { toHast } from "mdast-util-to-hast"
import { optionOrder, Quiz, quizHash, quizId } from "../../util/quiz"

const markdown = unified().use(remarkParse).use(remarkGfm)

function questionMarkdown(source: string): string {
  // Several source questions contain bare IAM JSON. Keep its formatting readable.
  const start = source.search(/(?:^|\n)\{/)
  const end = source.lastIndexOf("\n}")
  if (start >= 0 && end > start) {
    const json = source.slice(start, end + 2).trim()
    try {
      JSON.parse(json)
      return source.slice(0, start) + "\n\n```json\n" + json + "\n```\n\n" + source.slice(end + 2)
    } catch {
      // Ordinary prose or a non-JSON example: render the original Markdown.
    }
  }
  return source
}

function renderMarkdown(source: string): ElementContent[] {
  const links = source.replace(
    /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_match, target, label) => `[${label || target}](<${target}>)`,
  )
  const tree = markdown.runSync(markdown.parse(links)) as MarkdownRoot
  const html = toHast(tree)
  return (html?.type === "root" ? html.children : []) as ElementContent[]
}

export function element(
  tagName: string,
  properties: Properties = {},
  children: ElementContent[] = [],
): Element {
  return { type: "element", tagName, properties, children }
}

export const text = (value: string): ElementContent => ({ type: "text", value })

export function renderQuiz(quiz: Quiz, number: number, slug: string): Element {
  const id = quizId(quiz)
  const domId = `quiz-${quizHash(slug)}-${id}-${number}`
  const correct = quiz.options.flatMap((option, index) => (option.correct ? [index] : []))
  const needed = correct.length
  return element(
    "section",
    {
      className: ["quiz-card"],
      id: domId,
      dataQuizId: id,
      dataCorrect: correct.join(","),
      dataNeeded: needed,
      ariaLabelledBy: `${domId}-title`,
    },
    [
      element("h3", { className: ["quiz-card-title"], id: `${domId}-title` }, [
        text(`Question ${number}`),
      ]),
      element(
        "div",
        { className: ["quiz-prompt"] },
        renderMarkdown(questionMarkdown(quiz.question)),
      ),
      element("fieldset", { className: ["quiz-options"] }, [
        element("legend", {}, [
          text(needed === 1 ? "Select one answer" : `Select ${needed} answers`),
        ]),
        ...optionOrder(quiz).map((index, position) =>
          element("label", { className: ["quiz-option"], dataOption: index }, [
            element("input", {
              type: needed === 1 ? "radio" : "checkbox",
              name: domId,
              value: String(index),
              disabled: true,
            }),
            element("span", { className: ["quiz-option-letter"], ariaHidden: "true" }, [
              text(String.fromCharCode(65 + position)),
            ]),
            element("span", { className: ["quiz-option-text"] }, [text(quiz.options[index].text)]),
            element("span", { className: ["quiz-option-result"] }),
          ]),
        ),
      ]),
      element("div", { className: ["quiz-actions"] }, [
        element("button", { type: "button", className: ["quiz-check"], disabled: true }, [
          text("Check answer"),
        ]),
        element("button", { type: "button", className: ["quiz-retry"], hidden: true }, [
          text("Try again"),
        ]),
        element("span", { className: ["quiz-feedback"], role: "status", ariaLive: "polite" }, [
          text("Choose your answer to begin."),
        ]),
      ]),
      element("div", { className: ["quiz-explanation"], hidden: true }, [
        element("h4", {}, [text("Explanation")]),
        ...renderMarkdown(quiz.details || "The correct choices are highlighted above."),
      ]),
    ],
  )
}

export function renderQuizSummary(count: number): RootContent {
  return element(
    "div",
    { className: ["quiz-summary"], role: "region", ariaLabel: "Quiz progress", hidden: true },
    [
      element("div", { className: ["quiz-summary-text"] }, [
        element("strong", { className: ["quiz-answered"] }, [text(`0 / ${count} checked`)]),
        element("span", { className: ["quiz-score"] }, [text("No answers checked yet")]),
      ]),
      element("progress", {
        className: ["quiz-progress"],
        max: count,
        value: 0,
        ariaLabel: "Questions checked",
      }),
      element("div", { className: ["quiz-summary-actions"] }, [
        element("button", { type: "button", className: ["quiz-next"] }, [text("Next unanswered")]),
        element("button", { type: "button", className: ["quiz-reset"] }, [text("Reset quiz")]),
      ]),
      element("span", { className: ["quiz-storage-note"] }, [
        text("Progress is saved in this browser."),
      ]),
    ],
  )
}
