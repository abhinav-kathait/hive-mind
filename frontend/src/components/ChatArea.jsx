import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import getMessages from '../features/getMessages'
import { setArtifacts, setMessages } from '../redux/messageSlice'
import ChatInput from './ChatInput'
import MessageList from './MessageList'
import Nav from './Nav'

function ChatArea({ selectedAgent, onAgentChange, draft, onDraftChange, onGoHome }) {
  const { selectedConversation } = useSelector(state => state.conversation)
  const conversationId = selectedConversation?._id
  const conversationTitle = selectedConversation?.title
  const dispatch = useDispatch()

  useEffect(() => {
    const getMesg = async () => {
      if (!conversationId || conversationTitle === 'New Chat') {
        dispatch(setMessages([]))
        dispatch(setArtifacts([]))
        return
      }

      const data = await getMessages(conversationId)
      dispatch(setMessages(data))
      const latestArtifactMessage = [...data]
        .reverse()
        .find(msg => msg.artifacts && msg.artifacts.length > 0)
      dispatch(setArtifacts(latestArtifactMessage?.artifacts || []))
    }

    getMesg()
  }, [conversationId, conversationTitle, dispatch])

  return (
    <main className='workspace-main'>
      <Nav onGoHome={onGoHome} />
      <MessageList
        selectedAgent={selectedAgent}
        onAgentChange={onAgentChange}
        onPrompt={onDraftChange}
      />
      <ChatInput
        selectedAgent={selectedAgent}
        onAgentChange={onAgentChange}
        value={draft}
        onValueChange={onDraftChange}
      />
    </main>
  )
}

export default ChatArea
