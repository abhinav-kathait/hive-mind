import {
  Check,
  Coins,
  Home as HomeIcon,
  LogOut,
  Menu,
  MessageSquare,
  PanelLeftIcon,
  PanelRight,
  PenSquare,
  Plus,
  Search,
  Trash2,
  User,
  X
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteConversation } from '../features/deleteConversation'
import { getConversations } from '../features/getConversations'
import logOut from '../features/logOut'
import {
  removeConversation,
  setConversations,
  setSelectedConversation
} from '../redux/conversationSlice'
import { setArtifacts, setMessages } from '../redux/messageSlice'
import { setUserdata } from '../redux/userSlice'
import BillingDrawer from './BillingDrawer'
import HiveMindLogo from './HiveMindLogo'

function SideBar({ onGoHome }) {
  const [collapsed, setCollapsed] = useState(false)
  const dispatch = useDispatch()
  const [imageError, setImageError] = useState(false)
  const { conversations, selectedConversation } = useSelector(state => state.conversation)
  const { userData } = useSelector(state => state.user)
  const [showBilling, setShowBilling] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    const getConv = async () => {
      const data = await getConversations()
      dispatch(setConversations(data))
    }
    getConv()
  }, [userData?._id, dispatch])

  const handleDeleteConversation = async conversationId => {
    if (!conversationId || deletingId) return
    setDeletingId(conversationId)
    const result = await deleteConversation(conversationId)
    setDeletingId(null)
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

  const filteredConversations = (conversations || []).filter(conv => {
    if (!searchQuery.trim()) return true
    const title = (conv?.title || 'New Chat').toLowerCase()
    return title.includes(searchQuery.trim().toLowerCase())
  })

  if (collapsed) {
    return (
      <>
        <button
          className='lg:hidden fixed left-4 top-3.5 z-50 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0b0b0e] text-zinc-400 hover:text-white cursor-pointer'
          aria-label='Open sidebar'
          onClick={() => setCollapsed(false)}
        >
          <Menu size={15} />
        </button>

        <div className='sidebar hidden lg:flex flex-col items-center w-[60px] h-screen border-r py-4 gap-2 shrink-0'>
          <button
            type='button'
            className='flex items-center justify-center w-9 h-9 rounded-xl hover:bg-red-500/10 transition-colors duration-150 bg-transparent border border-transparent hover:border-red-500/20 cursor-pointer'
            onClick={onGoHome}
            title='Hive Mind Home'
            aria-label='Hive Mind Home'
          >
            <HiveMindLogo size={26} />
          </button>

          <button
            type='button'
            className='flex items-center justify-center w-9 h-9 rounded-xl text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
            onClick={() => setCollapsed(false)}
            title='Open sidebar'
            aria-label='Open sidebar'
          >
            <PanelRight size={17} />
          </button>

          <button
            type='button'
            className='flex items-center justify-center w-9 h-9 rounded-xl text-white bg-gradient-to-br from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-md shadow-red-950/50 transition-all duration-150 border-none cursor-pointer'
            onClick={() => dispatch(setSelectedConversation(null))}
            title='New chat'
            aria-label='New chat'
          >
            <Plus size={17} />
          </button>

          <div className='flex-1 overflow-y-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-3 w-full flex flex-col items-center'>
            {conversations.map((conv, i) => {
              const isActive = selectedConversation?._id === conv?._id
              return (
                <button
                  type='button'
                  key={conv?._id || i}
                  title={conv?.title || 'New Chat'}
                  onClick={() => dispatch(setSelectedConversation(conv))}
                  className={`flex items-center justify-center cursor-pointer mb-1 w-9 h-9 rounded-xl border transition-colors duration-150 ${
                    isActive
                      ? 'bg-red-500/15 border-red-500/35 text-red-400'
                      : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05]'
                  }`}
                >
                  <MessageSquare size={14} />
                </button>
              )
            })}
          </div>

          <div className='relative shrink-0'>
            {userData?.avatar && !imageError ? (
              <img
                className='w-9 h-9 rounded-[10px] object-cover border border-red-500/35'
                src={userData?.avatar}
                alt={userData?.name || 'User avatar'}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] border border-white/[0.08] flex items-center justify-center'>
                <User size={15} className='text-zinc-400' />
              </div>
            )}
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <button
        type='button'
        className='lg:hidden fixed top-3.5 left-4 z-50 flex items-center justify-center w-8 h-8 rounded-lg bg-[#0b0b0e] border border-white/[0.08] text-zinc-400 hover:text-white transition-colors duration-150 cursor-pointer'
        aria-label='Open navigation menu'
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={14} />
      </button>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className='lg:hidden fixed inset-0 z-40 bg-black/65 backdrop-blur-sm'
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[278px] h-screen shrink-0 sidebar border-r transition-transform duration-250 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className='flex flex-col h-full'>
          {/* Brand Header */}
          <div className='flex items-center gap-2 px-4 py-3.5 border-b border-white/[0.07]'>
            <button
              type='button'
              onClick={() => {
                onGoHome?.()
                setMobileOpen(false)
              }}
              className='flex items-center gap-2.5 flex-1 min-w-0 bg-transparent border-none p-0 text-left cursor-pointer group'
              title='Go to Hive Mind Home'
            >
              <HiveMindLogo size={28} showGlow />
              <span className='text-[15.5px] font-bold text-white tracking-tight truncate group-hover:text-red-200 transition-colors'>
                Hive Mind
              </span>
              <span className='text-[10px] font-semibold uppercase tracking-wider text-red-300 bg-red-500/12 border border-red-500/25 px-2 py-0.5 rounded-full'>
                {userData?.plan || 'free'}
              </span>
            </button>

            <button
              type='button'
              className='flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 hover:text-red-300 hover:bg-red-500/10 transition-colors duration-150 bg-transparent border-none cursor-pointer'
              onClick={() => {
                onGoHome?.()
                setMobileOpen(false)
              }}
              title='Home Page'
              aria-label='Home Page'
            >
              <HomeIcon size={14} />
            </button>

            <button
              type='button'
              className='flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 hover:text-red-300 hover:bg-red-500/10 transition-colors duration-150 bg-transparent border-none cursor-pointer'
              onClick={() => {
                dispatch(setSelectedConversation(null))
                setMobileOpen(false)
              }}
              title='New chat'
              aria-label='New chat'
            >
              <PenSquare size={14} />
            </button>

            <button
              type='button'
              className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
              onClick={() => setCollapsed(true)}
              title='Collapse sidebar'
              aria-label='Collapse sidebar'
            >
              <PanelLeftIcon size={16} />
            </button>

            <button
              type='button'
              onClick={() => setMobileOpen(false)}
              className='lg:hidden flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
              aria-label='Close sidebar'
            >
              <X size={16} />
            </button>
          </div>

          {/* Primary CTA + Search */}
          <div className='px-3.5 pt-3.5 pb-1 space-y-2.5'>
            <button
              type='button'
              className='w-full flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 rounded-xl py-2.5 border border-red-400/20 shadow-lg shadow-red-950/40 cursor-pointer transition-all duration-150'
              onClick={() => {
                dispatch(setSelectedConversation(null))
                setMobileOpen(false)
              }}
            >
              <Plus size={15} />
              New Chat
            </button>

            {conversations.length > 0 && (
              <div className='relative flex items-center'>
                <Search size={13} className='pointer-events-none absolute left-3 text-zinc-500' />
                <input
                  type='text'
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder='Search chats...'
                  aria-label='Search chats'
                  className='w-full rounded-xl border border-white/[0.07] bg-white/[0.025] py-1.5 pl-8 pr-7 text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-red-500/40 focus:outline-none transition-colors'
                />
                {searchQuery && (
                  <button
                    type='button'
                    onClick={() => setSearchQuery('')}
                    aria-label='Clear search'
                    className='absolute right-2 flex h-5 w-5 items-center justify-center rounded text-zinc-500 hover:text-white bg-transparent border-none cursor-pointer'
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Section Title */}
          <div className='px-4 pt-3 pb-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-widest text-zinc-600'>
            <span>
              {conversations.length === 0
                ? 'No Recent Conversations'
                : searchQuery
                  ? `Matches (${filteredConversations.length})`
                  : 'Recents'}
            </span>
          </div>

          {/* Conversation List */}
          <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
            {filteredConversations.map((conv, i) => {
              const isActive = selectedConversation?._id === conv?._id
              const isConfirming = confirmDeleteId === conv?._id
              const isDeleting = deletingId === conv?._id

              return (
                <div
                  key={conv?._id || i}
                  className={`group flex items-center gap-2 mb-1 px-2.5 py-2 rounded-xl border transition-all duration-150 ${
                    isActive
                      ? 'bg-red-500/12 border-red-500/30 shadow-[inset_2px_0_0_0_#ef4444]'
                      : 'bg-transparent border-transparent hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type='button'
                    onClick={() => {
                      dispatch(setSelectedConversation(conv))
                      setConfirmDeleteId(null)
                      setMobileOpen(false)
                    }}
                    className='flex flex-1 items-center gap-2.5 min-w-0 text-left bg-transparent border-none p-0 cursor-pointer'
                  >
                    <div
                      className={`flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-lg transition-colors duration-150 ${
                        isActive ? 'bg-red-500/20 text-red-400' : 'bg-white/[0.04] text-zinc-500'
                      }`}
                    >
                      <MessageSquare size={13} />
                    </div>
                    <span
                      className={`text-[13px] font-medium truncate ${
                        isActive ? 'text-white' : 'text-zinc-300'
                      }`}
                    >
                      {conv?.title || 'New Chat'}
                    </span>
                  </button>

                  {isConfirming ? (
                    <div className='flex items-center gap-1 shrink-0'>
                      <button
                        type='button'
                        disabled={isDeleting}
                        onClick={e => {
                          e.stopPropagation()
                          handleDeleteConversation(conv._id)
                        }}
                        title='Confirm delete chat'
                        aria-label='Confirm delete chat'
                        className='flex items-center justify-center w-6 h-6 rounded-md bg-red-600 hover:bg-red-500 text-white border-none cursor-pointer transition-colors disabled:opacity-50'
                      >
                        {isDeleting ? (
                          <span className='h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white' />
                        ) : (
                          <Check size={12} />
                        )}
                      </button>
                      <button
                        type='button'
                        disabled={isDeleting}
                        onClick={e => {
                          e.stopPropagation()
                          setConfirmDeleteId(null)
                        }}
                        title='Cancel delete'
                        aria-label='Cancel delete'
                        className='flex items-center justify-center w-6 h-6 rounded-md bg-white/[0.07] hover:bg-white/[0.14] text-zinc-300 border-none cursor-pointer transition-colors'
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type='button'
                      onClick={e => {
                        e.stopPropagation()
                        setConfirmDeleteId(conv._id)
                      }}
                      title='Delete chat'
                      aria-label={`Delete ${conv?.title || 'chat'}`}
                      className='opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 flex items-center justify-center w-6 h-6 rounded-md text-zinc-500 hover:text-red-400 hover:bg-red-500/12 bg-transparent border-none cursor-pointer transition-all duration-150 shrink-0'
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              )
            })}

            {conversations.length > 0 && filteredConversations.length === 0 && (
              <div className='px-3 py-6 text-center text-xs text-zinc-500'>
                No chats match &ldquo;{searchQuery}&rdquo;
              </div>
            )}
          </div>

          <div className='mx-3 h-px bg-white/[0.07]' />

          {/* User Profile & Actions */}
          <div className='px-3.5 py-3.5'>
            {userData ? (
              <div className='flex items-center gap-2.5 rounded-xl px-2.5 py-2 bg-white/[0.02] border border-white/[0.06] hover:border-red-500/25 transition-colors duration-150'>
                <div className='relative shrink-0'>
                  {userData?.avatar && !imageError ? (
                    <img
                      className='w-9 h-9 rounded-[10px] object-cover border border-red-500/35'
                      src={userData?.avatar}
                      alt={userData?.name || 'User avatar'}
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
                      <User size={15} className='text-zinc-400' />
                    </div>
                  )}
                </div>

                <div className='flex-1 min-w-0'>
                  <p className='text-[13px] font-semibold text-zinc-100 truncate'>
                    {userData?.name || 'user'}
                  </p>
                  <p className='text-[11px] text-zinc-500 mt-px capitalize'>
                    {userData?.plan || 'Free'} plan
                  </p>
                </div>

                <div className='flex gap-1'>
                  <button
                    type='button'
                    onClick={() => setShowBilling(true)}
                    title='Plans & credits'
                    aria-label='Plans and credits'
                    className='flex items-center justify-center w-7 h-7 rounded-lg border-none bg-transparent text-amber-400 cursor-pointer hover:bg-red-500/12 hover:text-red-300 transition-all duration-150'
                  >
                    <Coins size={16} />
                  </button>
                  <button
                    type='button'
                    title='Log out'
                    aria-label='Log out'
                    className='flex items-center justify-center w-7 h-7 rounded-lg border-none bg-transparent text-zinc-500 cursor-pointer hover:bg-red-500/12 hover:text-red-400 transition-all duration-150'
                    onClick={() => {
                      logOut()
                      dispatch(setUserdata(null))
                    }}
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <div className='w-full flex items-center justify-center gap-2 text-xs font-medium text-zinc-400 bg-white/[0.03] border border-white/[0.07] rounded-xl py-2.5'>
                Sign in to save chats
              </div>
            )}
          </div>
        </div>
      </aside>

      <BillingDrawer open={showBilling} onClose={() => setShowBilling(false)} />
    </>
  )
}

export default SideBar
