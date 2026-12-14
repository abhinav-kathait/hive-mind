import fs from "fs"
import { PDFParse } from "pdf-parse"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import { checkAgentLimit } from "../config/agentLimit.js"
import { getModel } from "../config/llmModels.js"
import { vectorStore } from "../config/vectorDb.js"
import { deductCredits } from "../utils/deductCredits.js"

export const pdfRag = async (state) => {
    let pdf = null
    try {
        await checkAgentLimit(state.userId, "pdf")
        if (!state.file?.path) {
            return {
                ...state,
                aiResponse: "No PDF file was provided."
            }
        }

        const buffer = fs.readFileSync(state.file.path)
        pdf = new PDFParse({ data: buffer })

        const result = await pdf.getText()
        const text = (result?.text || "").trim()

        if (!text) {
            return {
                ...state,
                aiResponse: "I couldn't extract any readable text from the uploaded PDF."
            }
        }

        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200
        })

        const docs = await splitter.createDocuments([text])
        if (!docs.length) {
            return {
                ...state,
                aiResponse: "The uploaded PDF did not contain enough text to analyze."
            }
        }

        const collectionName = `pdf-${Date.now()}`
        const store = await vectorStore(docs, collectionName)
        const relevantDocs = await store.similaritySearch(state.prompt || "Summarize this document", 5)
        const context = relevantDocs.map(d => d.pageContent).join("\n\n")

        const llm = await getModel("pdf-rag")
        const messages = [
            new SystemMessage(`You are Hive Mind PDF Assistant.

Rules:

- Answer ONLY from the uploaded PDF.

- Never make up information.

- If the answer is not present in the PDF, reply:

"I couldn't find this information in the uploaded PDF."

- Use Markdown formatting.
`),
            new HumanMessage(`Context:\n${context}\n\nQuestion: ${state.prompt}`)
        ]

        const response = await llm.invoke(messages)
        await deductCredits(state.userId, "pdf")

        return {
            ...state,
            aiResponse: response?.content || "No response generated."
        }
    } catch (error) {
        console.log(error)
        return {
            ...state,
            aiResponse: error?.data?.message || "failed to analyze pdf"
        }
    } finally {
        try {
            await pdf?.destroy?.()
        } catch {
            // ignore parser cleanup errors
        }
        if (state.file?.path && fs.existsSync(state.file.path)) {
            try {
                fs.unlinkSync(state.file.path)
            } catch {
                // ignore file cleanup errors
            }
        }
    }
}
