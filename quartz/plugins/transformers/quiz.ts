import type { Root, Element } from "hast"
import { toString } from "hast-util-to-string"
import { visit, SKIP } from "unist-util-visit"
import type { QuartzTransformerPlugin } from "../types"
import { parseQuiz } from "../../util/quiz"
import { element, renderQuiz, renderQuizSummary, text } from "./quiz-render"
// @ts-ignore: Quartz bundles inline browser scripts as text.
import quizScript from "../../components/scripts/quiz.inline"
import quizStyle from "../../components/styles/quiz.scss"

export const Quiz: QuartzTransformerPlugin = () => ({
  name: "Quiz",
  htmlPlugins() {
    return [
      () => (tree: Root, file) => {
        let count = 0
        visit(tree, "element", (node, index, parent) => {
          if (node.tagName !== "pre" || index === undefined || !parent) return
          const code = node.children.find(
            (child): child is Element => child.type === "element" && child.tagName === "code",
          )
          const classes = code?.properties.className
          if (!code || !Array.isArray(classes) || !classes.includes("language-quiz")) return
          try {
            parent.children[index] = renderQuiz(
              parseQuiz(toString(code)),
              ++count,
              file.data.slug || "index",
            )
          } catch (error) {
            file.fail(`Invalid quiz: ${(error as Error).message}`, node.position)
          }
          return SKIP
        })
        if (count) {
          tree.children.unshift(renderQuizSummary(count))
          tree.children.push(
            element("noscript", {}, [
              text(
                "Enable JavaScript to answer these quizzes. Your notes and questions remain readable without it.",
              ),
            ]),
          )
        }
      },
    ]
  },
  externalResources() {
    return {
      js: [
        {
          script: quizScript,
          loadTime: "afterDOMReady",
          contentType: "inline",
          moduleType: "module",
        },
      ],
      css: [{ content: quizStyle, inline: true }],
    }
  },
})
