import { Check, Copy, ExternalLink, Terminal, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import HiveMindLogo from './HiveMindLogo'

function MessageBubble({ role, content, images, agent }) {
  const isUser = role === 'user'
  const [lightBox, setLightBox] = useState(null)
  const [copiedCode, setCopiedCode] = useState('')

  const copyCode = async code => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => {
      setCopiedCode('')
    }, 2000)
  }

  return (
    <div className={`message-row ${isUser ? 'user' : ''}`}>
      {!isUser && (
        <div className='message-avatar'>
          <HiveMindLogo size={20} />
        </div>
      )}

      <div className={`message-content ${isUser ? 'user' : ''}`}>
        {isUser ? (
          <div className='mb-1 flex items-center gap-1.5 text-[10px] font-medium text-red-200/80'>
            <UserRound size={12} />
            You
          </div>
        ) : (
          <div className='message-meta'>
            <span className='inline-block h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' />
            <span className='text-zinc-300 font-semibold'>{agent || 'Hive Mind'}</span>
          </div>
        )}

        {images?.length > 0 && (
          <div className='mt-3 flex flex-wrap gap-3'>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt='Attachment preview'
                onClick={() => setLightBox(img)}
                loading='lazy'
                onError={e => e.currentTarget.remove()}
                className='h-28 w-40 cursor-zoom-in rounded-xl border border-white/10 object-cover transition hover:border-red-500/40 hover:opacity-90'
              />
            ))}
          </div>
        )}

        <div className='markdown-body'>
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className='text-2xl font-bold text-white mt-5 mb-3 tracking-tight'>{children}</h1>
              ),
              h2: ({ children }) => (
                <h2 className='text-xl font-semibold text-zinc-100 mt-4 mb-2 tracking-tight'>{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className='text-lg font-semibold text-zinc-200 mt-3 mb-2'>{children}</h3>
              ),
              p: ({ children }) => (
                <p className='mb-3 whitespace-pre-wrap break-words'>{children}</p>
              ),
              ul: ({ children }) => (
                <ul className='list-disc pl-5 space-y-1 my-2 marker:text-red-400'>{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className='list-decimal pl-5 space-y-1 my-2 marker:text-red-400'>{children}</ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className='my-3 border-l-2 border-red-500/60 bg-red-500/[0.04] pl-4 py-2 pr-3 rounded-r-lg text-zinc-300'>
                  {children}
                </blockquote>
              ),
              table: ({ children }) => (
                <div className='overflow-x-auto my-4 rounded-xl border border-white/10'>
                  <table className='min-w-full border-collapse'>
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className='border-b border-white/10 bg-red-500/[0.08] px-3.5 py-2.5 text-left text-xs font-semibold text-red-200'>
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className='border-t border-white/[0.06] px-3.5 py-2.5 text-zinc-300'>
                  {children}
                </td>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  target='_blank'
                  rel='noreferrer'
                  className='text-red-400 hover:text-red-300 underline decoration-red-500/40 underline-offset-2 inline-flex items-center gap-1 transition-colors'
                >
                  {children}
                  <ExternalLink size={13} />
                </a>
              ),
              code: ({ className, children }) => {
                const value = String(children).trim()

                if (!className) {
                  return (
                    <code className='px-1.5 py-0.5 rounded-md bg-red-500/10 border border-red-500/20 text-red-300 font-mono text-[12px]'>
                      {value}
                    </code>
                  )
                }

                const language = className.replace('language-', '')
                const lines = value ? value.split('\n').length : 0
                const isCopied = copiedCode === value

                return (
                  <div className='my-4 overflow-hidden rounded-xl border border-white/[0.09] bg-[#08080b] shadow-[0_12px_32px_rgba(0,0,0,0.45)]'>
                    <div className='flex items-center justify-between bg-[#0f0f14] border-b border-white/[0.07] px-3.5 py-2'>
                      <div className='flex items-center gap-2.5'>
                        <div className='flex items-center gap-1.5'>
                          <span className='w-2.5 h-2.5 rounded-full bg-red-500/90' />
                          <span className='w-2.5 h-2.5 rounded-full bg-zinc-700' />
                          <span className='w-2.5 h-2.5 rounded-full bg-zinc-700' />
                        </div>
                        <span className='inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-500/10 border border-red-500/20 text-[10.5px] font-mono font-medium uppercase tracking-wider text-red-300'>
                          <Terminal size={10} />
                          {language}
                        </span>
                        <span className='text-[10.5px] text-zinc-500 hidden sm:inline'>
                          {lines} {lines === 1 ? 'line' : 'lines'}
                        </span>
                      </div>

                      <button
                        type='button'
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-500/12 border-emerald-500/30 text-emerald-300'
                            : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-red-500/35'
                        }`}
                        onClick={() => copyCode(value)}
                      >
                        {isCopied ? (
                          <>
                            <Check size={13} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <SyntaxHighlighter
                      language={language}
                      style={vscDarkPlus}
                      wrapLongLines
                      showLineNumbers
                      lineNumberStyle={{
                        color: '#3f3f46',
                        paddingRight: '14px',
                        userSelect: 'none'
                      }}
                      customStyle={{
                        margin: 0,
                        padding: '14px 16px',
                        background: '#08080b',
                        fontSize: '12.5px',
                        lineHeight: '1.6'
                      }}
                    >
                      {value}
                    </SyntaxHighlighter>
                  </div>
                )
              },
              img: ({ src }) => {
                if (!src) return null
                return (
                  <img
                    src={src}
                    alt='Message media'
                    onClick={() => setLightBox(src)}
                    loading='lazy'
                    onError={e => e.currentTarget.remove()}
                    className='w-40 h-28 rounded-xl object-cover border border-white/10 cursor-zoom-in hover:border-red-500/40 hover:opacity-90 transition'
                  />
                )
              }
            }}
          >
            {content}
          </Markdown>
        </div>
      </div>

      {isUser && (
        <div className='message-avatar user'>
          <UserRound size={14} />
        </div>
      )}

      {lightBox && (
        <div
          className='fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6'
          onClick={() => setLightBox(null)}
        >
          <button
            type='button'
            aria-label='Close image preview'
            className='absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-red-500/20 border border-white/10 rounded-full p-2 cursor-pointer transition-colors'
            onClick={() => setLightBox(null)}
          >
            <X />
          </button>
          <img
            src={lightBox}
            alt='Expanded preview'
            onClick={e => e.stopPropagation()}
            className='max-w-[90vw] max-h-[85vh] rounded-2xl border border-red-500/20 shadow-2xl object-contain'
          />
        </div>
      )}
    </div>
  )
}

export default MessageBubble
