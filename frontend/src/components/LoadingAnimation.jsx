import HiveMindLogo from './HiveMindLogo'

function LoadingAnimation({ agent }) {
  return (
    <div className='message-row' role='status' aria-live='polite'>
      <div className='message-avatar animate-pulse'>
        <HiveMindLogo size={20} />
      </div>
      <div className='pt-0.5'>
        <div className='message-meta'>
          <span className='text-red-400 font-medium'>{agent || 'Hive Mind'}</span>
          <span>is thinking...</span>
        </div>
        <div className='flex h-6 items-center gap-1.5'>
          <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-red-500' />
          <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-red-400 [animation-delay:150ms]' />
          <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-rose-300 [animation-delay:300ms]' />
        </div>
      </div>
    </div>
  )
}

export default LoadingAnimation
