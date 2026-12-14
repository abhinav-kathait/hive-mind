import { checkAgentLimit } from "../config/agentLimit.js"
import { searchTool } from "../config/tavily.js"
import { deductCredits } from "../utils/deductCredits.js"

export const searchAgent = async (state) => {
    try {
        await checkAgentLimit(state.userId, "search")
        const results = await searchTool.invoke({
            query: state.prompt
        })

        if (!results || results.error) {
            console.warn("Tavily search error:", results?.error)
            return {
                ...state,
                searchResults: null,
                images: []
            }
        }

        const images = Array.isArray(results?.images)
            ? results.images
                .map(img => (typeof img === "string" ? img : img?.url))
                .filter(Boolean)
            : []

        await deductCredits(state.userId, "search")

        return {
            ...state,
            searchResults: results,
            images
        }
    } catch (error) {
        console.log(error)
        return {
            ...state,
            searchResults: null,
            images: [],
            aiResponse: error?.data?.message || "failed to search"
        }
    }
}
