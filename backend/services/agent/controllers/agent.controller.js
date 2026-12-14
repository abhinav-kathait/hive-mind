import axios from "axios"
import { graph } from "../graph/graph.js"
import { addMessage } from "../config/memory.js"

export const agent = async (req, res, next) => {
    try {
        const { prompt, conversationId, agent: selectedAgent } = req.body
        const file = req.file
        const userId = req.headers["x-user-id"]

        if (!prompt || !conversationId) {
            return res.status(400).json({ message: "prompt and conversationId are required" })
        }

        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId,
            role: "user",
            content: prompt
        })

        const result = await graph.invoke({
            prompt,
            conversationId,
            agent: selectedAgent,
            userId,
            file
        })

        const answer = result?.aiResponse || "No response generated."
        const images = Array.isArray(result?.images) ? result.images : []
        const artifacts = Array.isArray(result?.artifacts) ? result.artifacts : []

        await addMessage(conversationId, "user", prompt)
        await addMessage(conversationId, "assistant", answer)

        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId,
            role: "assistant",
            content: answer,
            images,
            artifacts
        })

        return res.status(200).json({
            answer,
            images,
            artifacts
        })
    } catch (error) {
        next(error)
    }
}
