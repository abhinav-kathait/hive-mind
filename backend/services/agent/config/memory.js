import redis from "../../../shared/redis/redis.js"
import { getMessages } from "../utils/getMessages.js"

const MEMORY_TTL_SECONDS = 24 * 60 * 60

export const getMemory = async (conversationId) => {
    const key = `messages-${conversationId}`
    const cached = await redis.get(key)
    if (cached) {
        try {
            const parsed = JSON.parse(cached)
            if (Array.isArray(parsed)) return parsed
        } catch {
            // Fall through to fetch fresh messages
        }
    }

    const messages = await getMessages(conversationId)
    const safeMessages = Array.isArray(messages) ? messages : []
    if (Array.isArray(messages)) {
        await redis.set(key, JSON.stringify(safeMessages), "EX", MEMORY_TTL_SECONDS)
    }

    return safeMessages
}

export const addMessage = async (conversationId, role, content) => {
    const key = `messages-${conversationId}`
    const rawMessages = await redis.get(key)
    let messages = []
    if (rawMessages) {
        try {
            const parsed = JSON.parse(rawMessages)
            if (Array.isArray(parsed)) messages = parsed
        } catch {
            messages = []
        }
    }

    messages.push({
        role,
        content
    })

    if (messages.length > 20) {
        messages.shift()
    }

    await redis.set(key, JSON.stringify(messages), "EX", MEMORY_TTL_SECONDS)
}
