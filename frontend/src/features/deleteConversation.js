import api from '../../utils/axios'

export const deleteConversation = async conversationId => {
  try {
    const { data } = await api.delete(`/api/chat/delete-conversation/${conversationId}`)
    return { ok: true, data }
  } catch (error) {
    console.log(error)
    return {
      ok: false,
      message: error?.response?.data?.message || 'Failed to delete conversation'
    }
  }
}
