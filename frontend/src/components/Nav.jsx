import { Check, Home, MessageSquare, Plus, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteConversation } from '../features/deleteConversation'
import { removeConversation, setSelectedConversation } from '../redux/conversationSlice'
import { setArtifacts, setMessages } from '../redux/messageSlice'
import HiveMindLogo from './HiveMindLogo'

function Nav({ onGoHome }) {
  const dispatch = useDispatch()
  const { selectedConversation } = useSelector(state => state.conversation)
  const { messages } = useSelector(state => state.message)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const title = selectedConversation?.title || 'Hive Mind Studio'

  const handleDeleteCurrent = async () => {
    if (!selectedConversation?._id || deleting) return
    setDeleting(true)
    const result = await deleteConversation(selectedConversation._id)
    setDeleting(false)
    setConfirmDelete(false)

    if (result?.ok) {
      dispatch(removeConversation(selectedConversation._id))
      dispatch(setMessages([]))
      dispatch(setArtifacts([]))
    }
  }

  return (
    <header className='topbar'>
      <div className='topbar-title'>
        {selectedConversation ? (
          <div className='topbar-icon'>
            <MessageSquare size={15} />
          </div>
        ) : (
          <HiveMindLogo size={32} />
        )}
        <div className='topbar-copy'>
          <strong>{title}</strong>
          <span>
            {selectedConversation
              ? 'Active conversation'
              : 'Focused black & crimson AI workspace'}
          </span>
        </div>
        {selectedConversation && (
          <span className='topbar-count'>{messages?.length || 0} messages</span>
        )}
      </div>

      <div className='flex items-center gap-2 shrink-0'>
        {selectedConversation && (
          confirmDelete ? (
            <div className='flex items-center gap-1 rounded-lg border border-red-500/35 bg-red-500/12 px-2 py-1'>
              <span className='hidden sm:inline text-[11px] text-red-200 mr-1'>Delete?</span>
              <button
                type='button'
                disabled={deleting}
                onClick={handleDeleteCurrent}
                aria-label='Confirm delete conversation'
                className='flex h-6 w-6 items-center justify-center rounded-md bg-red-600 hover:bg-red-500 text-white border-none cursor-pointer'
              >
                {deleting ? (
                  <span className='h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white' />
                ) : (
                  <Check size={12} />
                )}
              </button>
              <button
                type='button'
                disabled={deleting}
                onClick={() => setConfirmDelete(false)}
                aria-label='Cancel delete conversation'
                className='flex h-6 w-6 items-center justify-center rounded-md bg-white/[0.08] hover:bg-white/[0.15] text-zinc-200 border-none cursor-pointer'
              >
                <X size={12} />
              </button>
            </div>
          ) : (
            <button
              type='button'
              className='topbar-action hover:!border-red-500/45 hover:!text-red-300'
              onClick={() => setConfirmDelete(true)}
              aria-label='Delete current chat'
              title='Delete chat'
            >
              <Trash2 size={14} className='text-red-400' />
              <span className='topbar-action-label'>Delete</span>
            </button>
          )
        )}

        <button
          type='button'
          className='topbar-action'
          onClick={onGoHome}
          aria-label='Go to Home page'
          title='Home Page'
        >
          <Home size={14} className='text-red-400' />
          <span className='topbar-action-label'>Home</span>
        </button>

        <button
          type='button'
          className='topbar-action'
          onClick={() => {
            setConfirmDelete(false)
            dispatch(setSelectedConversation(null))
          }}
          aria-label='Start a new chat'
        >
          <Plus size={15} className='text-red-400' />
          <span className='topbar-action-label'>New chat</span>
        </button>
      </div>
    </header>
  )
}

export default Nav
