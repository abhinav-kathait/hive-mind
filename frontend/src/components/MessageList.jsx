import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Code2,
  FileText,
  Globe,
  Image,
  Layers,
  MessageSquare,
  MessagesSquare,
  Presentation,
  Sparkles,
  Trash2,
  X,
  Zap
} from 'lucide-react'
import { deleteConversation } from '../features/deleteConversation'
import { removeConversation, setSelectedConversation } from '../redux/conversationSlice'
import { setArtifacts, setMessages } from '../redux/messageSlice'
import LoadingAnimation from './LoadingAnimation'
import MessageBubble from './MessageBubble'

const modes = [
  { name: 'Auto', description: 'Choose the right mode for your task.', icon: Zap, prompt: 'Help me get started with a new idea.' },
  { name: 'Chat', description: 'Explore a question or work through an idea.', icon: MessageSquare, prompt: 'Help me think through an idea.' },
  { name: 'Coding', description: 'Plan, write, and debug code.', icon: Code2, prompt: 'Help me plan and build a feature.' },
  { name: 'PDF', description: 'Ask questions about a document.', icon: FileText, prompt: 'Summarize the key points in this document.' },
  { name: 'PPT', description: 'Create a clear presentation outline.', icon: Presentation, prompt: 'Help me outline a presentation about ' },
  { name: 'Vision', description: 'Understand and discuss an image.', icon: Image, prompt: 'Describe the important details in this image.' },
  { name: 'Search', description: 'Research a topic and find useful context.', icon: Globe, prompt: 'Research the latest information about ' }
]

function MessageList({ selectedAgent, onAgentChange, onPrompt }) {
  const dispatch = useDispatch()
  const { selectedConversation, conversations } = useSelector(state => state.conversation)
  const { messages, isLoading, artifacts } = useSelector(state => state.message)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const bottemRef = useRef(null)

  useEffect(() => {
    requestAnimationFrame(() => {
      bottemRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end'
      })
    })
  }, [messages?.length, isLoading])

  const handleDeleteRecent = async conversationId => {
    const result = await deleteConversation(conversationId)
    setConfirmDeleteId(null)
    if (result?.ok) {
      const wasSelected = selectedConversation?._id === conversationId
      dispatch(removeConversation(conversationId))
      if (wasSelected) {
        dispatch(setMessages([]))
        dispatch(setArtifacts([]))
      }
    }
  }

  const showWelcome = !selectedConversation || !messages?.length

  return (
    <div className='message-scroll px-0 py-0'>
      {showWelcome ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className='workspace-landing'
        >
          <div className='eyebrow'>
            <span className='eyebrow-dot' />
            HIVE MIND WORKSPACE
          </div>
          <h1 className='landing-heading'>What can we help you make?</h1>
          <p className='landing-description'>
            Bring a question, a document, or a new idea. Choose an agent mode below and build with live code and instant previews.
          </p>

          <div className='metric-grid' aria-label='Workspace overview'>
            <div className='metric-card'>
              <div className='metric-label'>
                <span>Agent modes</span>
                <Sparkles size={13} className='text-red-400/80' />
              </div>
              <div className='metric-value'>{modes.length}</div>
            </div>
            <div className='metric-card'>
              <div className='metric-label'>
                <span>Conversations</span>
                <MessagesSquare size={13} className='text-red-400/80' />
              </div>
              <div className='metric-value'>{conversations?.length || 0}</div>
            </div>
            <div className='metric-card'>
              <div className='metric-label'>
                <span>Messages here</span>
                <MessageSquare size={13} className='text-red-400/80' />
              </div>
              <div className='metric-value'>{messages?.length || 0}</div>
            </div>
            <div className='metric-card'>
              <div className='metric-label'>
                <span>Code artifacts</span>
                <Layers size={13} className='text-red-400/80' />
              </div>
              <div className='metric-value'>{artifacts?.length || 0}</div>
            </div>
          </div>

          <section className='landing-section'>
            <div className='section-heading'>
              <h2>Choose a mode</h2>
              <span>Active: {selectedAgent}</span>
            </div>
            <div className='mode-grid'>
              {modes.map(({ name, description, icon: Icon, prompt }) => (
                <button
                  type='button'
                  className={`mode-card ${selectedAgent === name ? 'active' : ''}`}
                  key={name}
                  onClick={() => {
                    onAgentChange(name)
                    onPrompt(prompt)
                  }}
                >
                  <span className='mode-icon'>
                    <Icon size={15} />
                  </span>
                  <span className='mode-copy'>
                    <strong>{name}</strong>
                    <span>{description}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className='landing-section'>
            <div className='section-heading'>
              <h2>Recent conversations</h2>
              <span>{conversations?.length || 0} total</span>
            </div>
            {conversations?.length ? (
              <div className='recent-list'>
                {conversations.slice(0, 4).map(conversation => {
                  const isConfirming = confirmDeleteId === conversation._id
                  return (
                    <div key={conversation._id} className='recent-item group'>
                      <button
                        type='button'
                        className='flex items-center gap-3 min-w-0 flex-1 text-left bg-transparent border-none p-0 cursor-pointer'
                        onClick={() => dispatch(setSelectedConversation(conversation))}
                      >
                        <span className='recent-item-icon'>
                          <MessageSquare size={14} />
                        </span>
                        <span className='recent-item-title'>
                          {conversation.title || 'New Chat'}
                        </span>
                      </button>

                      <div className='flex items-center gap-1.5 shrink-0'>
                        {isConfirming ? (
                          <>
                            <button
                              type='button'
                              onClick={() => handleDeleteRecent(conversation._id)}
                              aria-label='Confirm delete conversation'
                              className='flex h-6 w-6 items-center justify-center rounded-md bg-red-600 hover:bg-red-500 text-white border-none cursor-pointer'
                            >
                              <Check size={12} />
                            </button>
                            <button
                              type='button'
                              onClick={() => setConfirmDeleteId(null)}
                              aria-label='Cancel delete conversation'
                              className='flex h-6 w-6 items-center justify-center rounded-md bg-white/10 hover:bg-white/20 text-zinc-300 border-none cursor-pointer'
                            >
                              <X size={12} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type='button'
                              onClick={() => setConfirmDeleteId(conversation._id)}
                              aria-label={`Delete ${conversation.title || 'conversation'}`}
                              title='Delete chat'
                              className='opacity-100 sm:opacity-0 sm:group-hover:opacity-100 flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/12 bg-transparent border-none cursor-pointer transition-all'
                            >
                              <Trash2 size={13} />
                            </button>
                            <ArrowUpRight
                              size={14}
                              className='text-zinc-600 group-hover:text-red-400 transition-colors shrink-0'
                            />
                          </>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className='recent-empty'>
                Your conversations will appear here after your first chat.
              </div>
            )}
          </section>
        </motion.div>
      ) : (
        <div className='mx-auto flex w-full max-w-[920px] flex-col gap-6 px-5 py-7 md:px-8 md:py-9'>
          {messages.map((msg, index) => (
            <MessageBubble
              key={msg._id || `${msg.role}-${index}`}
              role={msg?.role}
              content={msg?.content}
              images={msg?.images || []}
              agent={msg?.agent}
            />
          ))}
          {isLoading && <LoadingAnimation agent={selectedAgent} />}
          <div ref={bottemRef} />
        </div>
      )}
    </div>
  )
}

export default MessageList
