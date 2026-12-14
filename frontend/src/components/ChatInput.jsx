import {
  Code2,
  FileText,
  Globe,
  Image,
  MessageSquare,
  Mic,
  MicOff,
  Paperclip,
  Presentation,
  Send,
  X,
  Zap
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createConversation } from '../features/createConversation'
import sendMessage from '../features/sendMessage'
import { updateConversation } from '../features/updateConversation'
import { addConversation, setConvTitle, setSelectedConversation } from '../redux/conversationSlice'
import { addMessage, setArtifacts, setIsLoading } from '../redux/messageSlice'

const agents = [
  { label: 'Auto', icon: Zap },
  { label: 'Chat', icon: MessageSquare },
  { label: 'Coding', icon: Code2 },
  { label: 'PDF', icon: FileText },
  { label: 'PPT', icon: Presentation },
  { label: 'Vision', icon: Image },
  { label: 'Search', icon: Globe }
]

function ChatInput({ selectedAgent, onAgentChange, value, onValueChange }) {
  const [selectedFile, setSelectedFile] = useState(null)
  const [listening, setListening] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const recognitionRef = useRef(null)
  const fileRef = useRef(null)
  const dispatch = useDispatch()
  const { selectedConversation } = useSelector(state => state.conversation)
  const { isLoading } = useSelector(state => state.message)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return undefined

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = true
    recognition.continuous = true
    recognition.onresult = event => {
      let transcript = ''
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        transcript += event.results[index][0].transcript
      }
      onValueChange(transcript)
    }
    recognition.onend = () => setListening(false)
    recognition.onerror = () => setListening(false)
    recognitionRef.current = recognition

    return () => recognition.stop()
  }, [onValueChange])

  const toggleMic = () => {
    if (!recognitionRef.current) {
      setErrorMessage('Voice input is not supported in this browser.')
      return
    }
    setErrorMessage('')
    if (listening) {
      recognitionRef.current.stop()
      setListening(false)
    } else {
      recognitionRef.current.start()
      setListening(true)
    }
  }

  const handleSendMessage = async () => {
    const prompt = value.trim()
    if (!prompt || isLoading) return

    setErrorMessage('')
    dispatch(setIsLoading(true))

    try {
      let conversation = selectedConversation
      if (!conversation) {
        conversation = await createConversation()
        if (!conversation?._id) throw new Error('A new conversation could not be created.')
        dispatch(setSelectedConversation(conversation))
        dispatch(addConversation(conversation))
      }

      if (conversation.title === 'New Chat') {
        await updateConversation({ id: conversation._id, title: prompt })
        dispatch(setConvTitle({ conversationId: conversation._id, title: prompt.slice(0, 40) }))
      }

      const formData = new FormData()
      formData.append('prompt', prompt)
      formData.append('conversationId', conversation._id)
      formData.append('agent', selectedAgent.toLowerCase())
      if (selectedFile) formData.append('file', selectedFile)

      const data = await sendMessage(formData)
      if (!data?.answer) throw new Error('The agent could not complete this request. Please try again.')

      dispatch(addMessage({ role: 'user', content: prompt }))
      dispatch(addMessage({ role: 'assistant', content: data.answer, images: data.images || [], agent: selectedAgent }))
      dispatch(setArtifacts(data.artifacts || []))
      onValueChange('')
      setSelectedFile(null)
      if (fileRef.current) fileRef.current.value = ''
    } catch (error) {
      setErrorMessage(error?.message || 'Something went wrong while sending your message. Please try again.')
    } finally {
      dispatch(setIsLoading(false))
    }
  }

  return (
    <div className='chat-composer-wrap'>
      {errorMessage && (
        <div className='chat-error' role='alert'>
          {errorMessage}
        </div>
      )}
      <div className='chat-composer'>
        <div className='agent-mode-list' aria-label='Choose an agent mode'>
          {agents.map(({ label, icon: Icon }) => (
            <button
              type='button'
              key={label}
              onClick={() => onAgentChange(label)}
              className={`agent-mode-button ${selectedAgent === label ? 'active' : ''}`}
              aria-pressed={selectedAgent === label}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {selectedFile && (
          <div className='my-2 inline-flex max-w-full items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-2.5 py-2'>
            {selectedFile.type.startsWith('image/') ? (
              <Image size={16} className='shrink-0 text-red-400' />
            ) : (
              <FileText size={16} className='shrink-0 text-red-400' />
            )}
            <div className='min-w-0'>
              <p className='max-w-[240px] truncate text-xs text-zinc-100'>{selectedFile.name}</p>
              <p className='mt-0.5 text-[10px] text-zinc-400'>
                {(selectedFile.size / 1024).toFixed(0)} KB
              </p>
            </div>
            <button
              type='button'
              aria-label='Remove attachment'
              className='grid h-7 w-7 shrink-0 place-items-center rounded-md text-zinc-400 hover:bg-red-500/15 hover:text-white cursor-pointer border-none bg-transparent'
              onClick={() => {
                setSelectedFile(null)
                if (fileRef.current) fileRef.current.value = ''
              }}
            >
              <X size={14} />
            </button>
          </div>
        )}

        <textarea
          placeholder='Message Hive Mind...'
          onChange={event => onValueChange(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              handleSendMessage()
            }
          }}
          value={value}
          className='composer-textarea'
          rows={2}
          aria-label='Write a message'
          disabled={isLoading}
        />

        <div className='composer-toolbar'>
          <div className='composer-tool-group'>
            <input
              type='file'
              accept='.pdf,image/*'
              hidden
              ref={fileRef}
              onChange={event => {
                const file = event.target.files?.[0]
                if (file) setSelectedFile(file)
              }}
            />
            <button
              type='button'
              className='composer-tool'
              aria-label='Attach a PDF or image'
              onClick={() => fileRef.current?.click()}
              disabled={isLoading}
            >
              <Paperclip size={16} />
            </button>
            <button
              type='button'
              onClick={toggleMic}
              aria-label={listening ? 'Stop voice input' : 'Start voice input'}
              aria-pressed={listening}
              className={`composer-tool ${listening ? '!bg-red-500/15 !border-red-500/30 !text-red-400' : ''}`}
              disabled={isLoading}
            >
              {listening ? <Mic size={16} /> : <MicOff size={16} />}
            </button>
          </div>

          <button
            type='button'
            disabled={!value.trim() || isLoading}
            onClick={handleSendMessage}
            aria-label='Send message'
            className='composer-send'
          >
            {isLoading ? (
              <span className='h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white' />
            ) : (
              <Send size={15} />
            )}
          </button>
        </div>
      </div>
      <div className='composer-hint'>Enter to send · Shift + Enter for a new line</div>
    </div>
  )
}

export default ChatInput
