import { getModel } from "../config/llmModels.js"

const VALID_AGENTS = ["chat", "search", "coding", "pdf", "ppt", "vision"]

export const router = async (state) => {
    const requestedAgent = state.agent?.trim().toLowerCase()

    if (state.file) {
        if (state.file.mimetype === "application/pdf") {
            return {
                ...state,
                agent: "pdfRag"
            }
        }

        if (state.file.mimetype?.startsWith("image/")) {
            return {
                ...state,
                agent: "imageAnalyzer"
            }
        }
    }

    if (requestedAgent && requestedAgent !== "auto") {
        return {
            ...state,
            agent: VALID_AGENTS.includes(requestedAgent) || requestedAgent === "pdfRag" || requestedAgent === "imageAnalyzer"
                ? requestedAgent
                : "chat"
        }
    }

    try {
        const llm = await getModel("router")
        const prompt = `You are an agent router.

Available agents:

- chat
- search
- coding
- pdf
- ppt
- vision

Rules:

chat:
General conversation,
explanations,
learning,
questions.

search:
Current events,
latest information,
news,
recent developments,
internet lookup.

coding:
Generate code,
debug code,
build projects,
architecture,
API design.

pdf:
Questions about generating PDFs
or creating PDF documents.

ppt:
Questions about generating PPTs
or presentation slides.

vision:
Generate image,
create image.

Return ONLY one word:

chat
search
coding
pdf
ppt
vision

User Query:
${state.prompt}
`

        const response = await llm.invoke(prompt)
        const raw = (response?.content || "").trim().toLowerCase()
        const matched = VALID_AGENTS.find(name => new RegExp(`\\b${name}\\b`).test(raw)) || "chat"

        return {
            ...state,
            agent: matched
        }
    } catch (error) {
        console.log("router error:", error)
        return {
            ...state,
            agent: "chat"
        }
    }
}
