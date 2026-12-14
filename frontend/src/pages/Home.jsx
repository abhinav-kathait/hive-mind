import { signInWithPopup } from 'firebase/auth'
import { X } from 'lucide-react'
import { useState } from 'react'
import { FcGoogle } from 'react-icons/fc'
import { useDispatch, useSelector } from 'react-redux'
import Artifact from '../components/Artifact'
import ChatArea from '../components/ChatArea'
import HiveMindLogo from '../components/HiveMindLogo'
import LandingHome from '../components/LandingHome'
import SideBar from '../components/SideBar'
import { setUserdata } from '../redux/userSlice'
import api from '../../utils/axios'
import { auth, googleProvider } from '../../utils/firebase'

function Home() {
  const { userData } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const [selectedAgent, setSelectedAgent] = useState('Auto')
  const [draft, setDraft] = useState('')
  const [showHome, setShowHome] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  const handleLogin = async token => {
    const { data } = await api.post('/api/auth/login', { token })
    dispatch(setUserdata(data))
  }

  const googleLogin = async () => {
    if (authLoading) return
    setAuthError('')
    setAuthLoading(true)
    try {
      const data = await signInWithPopup(auth, googleProvider)
      const token = await data.user.getIdToken()
      await handleLogin(token)
      setAuthModalOpen(false)
      setShowHome(false)
    } catch (error) {
      console.log(error)
      setAuthError(error?.message || 'Sign in could not be completed. Please try again.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLaunchWithPrompt = (agentName, promptText) => {
    setSelectedAgent(agentName)
    setDraft(promptText)
    if (userData) {
      setShowHome(false)
    } else {
      setAuthModalOpen(true)
    }
  }

  const isLandingVisible = !userData || showHome

  return (
    <>
      {isLandingVisible ? (
        <LandingHome
          userData={userData}
          onEnterWorkspace={() => setShowHome(false)}
          onLaunchWithPrompt={handleLaunchWithPrompt}
          onOpenLogin={() => {
            setAuthError('')
            setAuthModalOpen(true)
          }}
        />
      ) : (
        <div className='app-shell'>
          <SideBar onGoHome={() => setShowHome(true)} />
          <ChatArea
            selectedAgent={selectedAgent}
            onAgentChange={setSelectedAgent}
            draft={draft}
            onDraftChange={setDraft}
            onGoHome={() => setShowHome(true)}
          />
          <Artifact />
        </div>
      )}

      {!userData && authModalOpen && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md'
          onClick={() => setAuthModalOpen(false)}
        >
          <div
            className='login-modal flex flex-col gap-5'
            onClick={e => e.stopPropagation()}
          >
            <button
              type='button'
              onClick={() => setAuthModalOpen(false)}
              aria-label='Close sign in modal'
              className='absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-red-500/35 cursor-pointer transition-colors'
            >
              <X size={15} />
            </button>

            <div className='flex items-center gap-3.5 pr-8'>
              <HiveMindLogo size={42} showGlow />
              <div className='flex flex-col gap-0.5'>
                <span className='text-[10px] font-semibold uppercase tracking-[0.18em] text-red-400'>
                  AI Workspace
                </span>
                <h2 className='text-[20px] font-bold tracking-tight text-white'>
                  Welcome to Hive Mind
                </h2>
              </div>
            </div>

            <p className='text-[13px] leading-relaxed text-zinc-400'>
              Sign in with Google to unlock multi-agent conversations, live code generation, and interactive previews.
            </p>

            {authError && (
              <div className='rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300'>
                {authError}
              </div>
            )}

            <button
              type='button'
              disabled={authLoading}
              className='login-button disabled:opacity-60'
              onClick={googleLogin}
            >
              <FcGoogle size={18} />
              {authLoading ? 'Signing in...' : 'Continue with Google'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Home
