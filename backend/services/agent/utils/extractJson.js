export const extractJson = (rawText = "") => {
    if (typeof rawText !== "string") {
        throw new Error("Expected string response from model")
    }

    const cleaned = rawText
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim()

    try {
        return JSON.parse(cleaned)
    } catch {
        const firstBrace = cleaned.indexOf("{")
        const lastBrace = cleaned.lastIndexOf("}")
        if (firstBrace !== -1 && lastBrace > firstBrace) {
            return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1))
        }
        throw new Error("Failed to parse JSON from model response")
    }
}
