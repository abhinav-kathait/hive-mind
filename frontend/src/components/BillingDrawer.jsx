import { AnimatePresence, motion } from 'motion/react'
import { Check, Crown, Sparkles, X } from 'lucide-react'
import { useSelector } from 'react-redux'
import { createOrder } from '../features/createOrder'
import { verifyPayment } from '../features/verifyPayment'

function BillingDrawer({ open, onClose }) {
  const { userData } = useSelector(state => state.user)

  const handleUpgrade = async plan => {
    try {
      const data = await createOrder(plan)
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data?.order?.amount,
        currency: data?.order?.currency,
        name: 'Hive Mind',
        description: `${data?.plan?.name} Plan`,
        order_id: data?.order?.id,
        handler: async response => {
          try {
            const res = await verifyPayment(response)
            console.log(res)
          } catch (error) {
            console.log(error)
          }
        },
        theme: {
          color: '#dc2626'
        }
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.log(error)
    }
  }

  const credits = userData?.credits || 0
  const totalCredits = userData?.totalCredits || 100
  const creditPercent = Math.min(100, Math.max(0, (credits / totalCredits) * 100))

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className='fixed inset-0 bg-black backdrop-blur-sm z-40'
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25 }}
            className='fixed right-0 top-0 z-50 h-screen w-full max-w-[390px] bg-[#09090c] border-l border-white/[0.08] shadow-2xl flex flex-col'
          >
            <div className='flex items-center justify-between p-5 border-b border-white/[0.08]'>
              <div>
                <div className='text-white text-lg font-semibold tracking-tight'>Billing</div>
                <div className='text-zinc-400 text-xs mt-0.5'>Plans &amp; Workspace Credits</div>
              </div>
              <button
                type='button'
                onClick={onClose}
                aria-label='Close billing drawer'
                className='w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-red-500/35 hover:bg-red-500/10 flex items-center justify-center cursor-pointer transition-colors'
              >
                <X size={17} className='text-zinc-300' />
              </button>
            </div>

            <div className='p-5'>
              <div className='rounded-2xl bg-gradient-to-br from-[#140b0e] to-[#0c0c10] border border-red-500/25 p-4'>
                <div className='flex justify-between items-center'>
                  <div>
                    <p className='text-zinc-400 text-xs uppercase tracking-wider font-medium'>
                      Current Plan
                    </p>
                    <h3 className='text-white text-xl font-bold capitalize mt-1'>
                      {userData?.plan || 'free'}
                    </h3>
                  </div>
                  <div className='w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/25 flex items-center justify-center'>
                    <Crown size={18} className='text-red-400' />
                  </div>
                </div>

                <div className='mt-5'>
                  <div className='flex justify-between text-xs text-zinc-400 mb-2'>
                    <span>Available Credits</span>
                    <span className='text-zinc-200 font-medium'>
                      {credits} / {totalCredits}
                    </span>
                  </div>

                  <div className='h-2 rounded-full bg-white/[0.08] overflow-hidden'>
                    <div
                      className='h-full bg-gradient-to-r from-red-600 to-rose-500 transition-all duration-500 rounded-full'
                      style={{ width: `${creditPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className='px-5 pb-6 flex-1 overflow-auto space-y-4'>
              <div className='rounded-2xl border border-white/[0.08] bg-[#0e0e13] p-4 hover:border-red-500/30 transition-colors'>
                <div className='flex items-center justify-between'>
                  <h3 className='text-white font-semibold'>Starter Plan</h3>
                  <span className='text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-300'>
                    500 Credits
                  </span>
                </div>
                <p className='text-red-400 text-2xl font-bold mt-2'>₹199</p>
                <ul className='mt-3 space-y-1.5 text-xs text-zinc-400'>
                  <li className='flex items-center gap-2'>
                    <Check size={13} className='text-red-400' /> All 7 specialized AI modes
                  </li>
                  <li className='flex items-center gap-2'>
                    <Check size={13} className='text-red-400' /> Interactive code &amp; live preview
                  </li>
                </ul>
                <button
                  type='button'
                  className='mt-4 w-full rounded-xl bg-white/[0.07] hover:bg-red-600 border border-white/[0.08] hover:border-red-500 py-2.5 text-sm font-semibold text-white transition-all cursor-pointer'
                  onClick={() => handleUpgrade('starter')}
                >
                  Upgrade to Starter
                </button>
              </div>

              <div className='rounded-2xl border border-red-500/35 bg-gradient-to-b from-[#170b0e] to-[#0e0e13] p-4 shadow-lg shadow-red-950/25'>
                <div className='flex items-center justify-between'>
                  <h3 className='text-white font-semibold flex items-center gap-1.5'>
                    <Sparkles size={14} className='text-red-400' /> Pro Plan
                  </h3>
                  <span className='text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-300'>
                    Best Value
                  </span>
                </div>
                <p className='text-red-400 text-2xl font-bold mt-2'>₹499</p>
                <p className='text-zinc-400 text-xs mt-1'>1000 Credits</p>
                <button
                  type='button'
                  className='mt-4 w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-950/50 border border-red-400/20 transition-all cursor-pointer'
                  onClick={() => handleUpgrade('pro')}
                >
                  Upgrade to Pro
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default BillingDrawer
