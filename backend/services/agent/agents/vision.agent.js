import axios from "axios"
import { checkAgentLimit } from "../config/agentLimit.js"
import { getModel } from "../config/llmModels.js"
import { deductCredits } from "../utils/deductCredits.js"
import { getFromS3 } from "../utils/getFromS3.js"
import { uploadToS3 } from "../utils/uploadToS3.js"

export const visionAgent = async (state) => {
    try {
        await checkAgentLimit(state.userId, "image")
        const llm = await getModel("image")
        const res = await llm.invoke(`
You are an elite AI image prompt engineer.

Convert the user request into a concise, highly detailed image generation prompt (max 400 characters).

Requirements:

- Cinematic lighting
- Professional composition
- Ultra realistic
- High detail
- Beautiful color palette
- Sharp focus
- 8K quality

Return only the image prompt.

User Request:
${state.prompt}
        `)

        const prompt = (res?.content || state.prompt || "").trim().slice(0, 500)
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?nologo=true`

        const imageRes = await axios.get(imageUrl, {
            responseType: "arraybuffer",
            timeout: 45000
        })

        const contentType = imageRes.headers?.["content-type"] || ""
        if (!contentType.startsWith("image/")) {
            throw new Error("Image provider returned a non-image response")
        }

        const buffer = Buffer.from(imageRes.data)
        const filename = `image-${Date.now()}.png`

        await uploadToS3(filename, buffer, contentType || "image/png")
        const downloadUrl = await getFromS3(filename, 15 * 60)

        await deductCredits(state.userId, "vision")

        return {
            ...state,
            aiResponse: `
![Generated Image](${downloadUrl})

📥 [Download Image](${downloadUrl})

⏳ Link expires in 15 minutes.`
        }
    } catch (error) {
        console.log(error)
        return {
            ...state,
            aiResponse: error?.data?.message || "failed to generate image"
        }
    }
}
