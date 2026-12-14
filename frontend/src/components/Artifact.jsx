import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  Maximize2,
  Minimize2,
  Monitor,
  PanelRightClose,
  PanelRightOpen,
  RotateCw,
  Smartphone,
  Tablet,
  WrapText,
  X
} from 'lucide-react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { AnimatePresence, easeInOut, motion } from 'motion/react'
import Editor from '@monaco-editor/react'

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: '100%' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, width: '768px' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: '375px' }
]

const getFileDotColor = (fileName = '') => {
  const name = fileName.toLowerCase()
  if (name.endsWith('.html')) return 'bg-orange-400'
  if (name.endsWith('.css')) return 'bg-rose-400'
  if (name.endsWith('.js') || name.endsWith('.jsx')) return 'bg-amber-400'
  if (name.endsWith('.ts') || name.endsWith('.tsx')) return 'bg-red-400'
  if (name.endsWith('.json')) return 'bg-emerald-400'
  if (name.endsWith('.py')) return 'bg-sky-400'
  return 'bg-zinc-400'
}

const detectLanguage = (fileName = '') => {
  const name = fileName.toLowerCase()
  if (name.endsWith('.html')) return 'html'
  if (name.endsWith('.css')) return 'css'
  if (name.endsWith('.js') || name.endsWith('.jsx')) return 'javascript'
  if (name.endsWith('.ts') || name.endsWith('.tsx')) return 'typescript'
  if (name.endsWith('.json')) return 'json'
  if (name.endsWith('.py')) return 'python'
  if (name.endsWith('.java')) return 'java'
  if (name.endsWith('.cpp')) return 'cpp'
  if (name.endsWith('.c')) return 'c'
  return 'plaintext'
}

const defineCrimsonTheme = monaco => {
  monaco.editor.defineTheme('hivemind-crimson', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: '', foreground: 'e4e4e7', background: '08080b' },
      { token: 'comment', foreground: '52525b', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'f87171', fontStyle: 'bold' },
      { token: 'operator', foreground: 'fca5a5' },
      { token: 'string', foreground: 'fda4af' },
      { token: 'number', foreground: 'fbbf24' },
      { token: 'type', foreground: 'fecaca' },
      { token: 'function', foreground: 'ffffff' },
      { token: 'tag', foreground: 'ef4444' },
      { token: 'attribute.name', foreground: 'fca5a5' },
      { token: 'attribute.value', foreground: 'fde68a' },
      { token: 'delimiter', foreground: '71717a' }
    ],
    colors: {
      'editor.background': '#08080b',
      'editor.foreground': '#e4e4e7',
      'editorLineNumber.foreground': '#3f3f46',
      'editorLineNumber.activeForeground': '#f87171',
      'editor.lineHighlightBackground': '#140b0e',
      'editor.lineHighlightBorder': '#ef44441a',
      'editorCursor.foreground': '#ef4444',
      'editor.selectionBackground': '#dc262638',
      'editor.inactiveSelectionBackground': '#dc26261f',
      'editorIndentGuide.background1': '#18181f',
      'editorIndentGuide.activeBackground1': '#ef444440',
      'editorGutter.background': '#08080b',
      'scrollbarSlider.background': '#ffffff14',
      'scrollbarSlider.hoverBackground': '#ef444444',
      'scrollbarSlider.activeBackground': '#ef444477'
    }
  })
}

function Artifact() {
  const [collapsed, setCollapsed] = useState(false)
  const { artifacts } = useSelector(state => state.message)
  const [tab, setTab] = useState('code')
  const [activeFile, setActiveFile] = useState(0)
  const [copied, setCopied] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [viewport, setViewport] = useState('desktop')
  const [wordWrap, setWordWrap] = useState(true)
  const [previewKey, setPreviewKey] = useState(0)

  if (!artifacts || artifacts.length === 0) return null

  const artifact = artifacts[0]
  const files = artifact?.files || []
  const safeIndex = activeFile < files.length ? activeFile : 0
  const file = files[safeIndex]

  const htmlFile = files.find(f => f.name === 'index.html')
  const cssFile = files.find(f => f.name === 'style.css')
  const jsFile = files.find(f => f.name === 'script.js')

  const canPreview = Boolean(htmlFile)

  const previewDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    ${cssFile?.content || ''}
  </style>
</head>
<body>
  ${htmlFile?.content || ''}
  <script>
    ${jsFile?.content || ''}
  </script>
</body>
</html>`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(file?.content || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    if (!file) return
    const blob = new Blob([file.content || ''], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = file.name || 'artifact.txt'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const handleOpenExternalPreview = () => {
    if (!canPreview) return
    const blob = new Blob([previewDoc], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank', 'noopener,noreferrer')
    setTimeout(() => URL.revokeObjectURL(url), 10000)
  }

  const lineCount = file?.content ? file.content.split('\n').length : 0
  const charCount = file?.content?.length || 0
  const language = detectLanguage(file?.name)
  const activeViewport = VIEWPORTS.find(v => v.id === viewport) || VIEWPORTS[0]

  const renderPanelContent = onClose => {
    if (collapsed && !onClose) {
      return (
        <div className='hidden lg:flex h-full border-l border-white/[0.07] bg-[#08080b] flex-col items-center py-4 gap-3 shrink-0'>
          <button
            className='flex items-center justify-center w-8 h-8 rounded-lg text-zinc-400 hover:text-red-300 hover:bg-red-500/10 transition-colors duration-150 bg-transparent border border-transparent hover:border-red-500/20 cursor-pointer shrink-0'
            onClick={() => setCollapsed(false)}
            title='Expand studio'
            aria-label='Expand code studio'
          >
            <PanelRightOpen size={16} />
          </button>
          <div className='w-5 h-px bg-white/[0.08]' />
          <div className='flex items-center gap-2 flex-1 min-w-0'>
            <div
              className='text-[10px] font-semibold text-zinc-500 tracking-[0.2em] uppercase whitespace-nowrap'
              style={{
                writingMode: 'vertical-lr',
                transform: 'rotate(180deg)'
              }}
            >
              {artifact?.title || 'Code Studio'}
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className='flex flex-col h-full bg-[#08080b]'>
        {/* Top Studio Header */}
        <div className='h-14 px-3.5 border-b border-white/[0.07] bg-[#0b0b0f] flex items-center justify-between gap-2 shrink-0'>
          <div className='flex items-center gap-2.5 min-w-0 flex-1'>
            <button
              className='flex items-center justify-center w-7 h-7 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors duration-150 bg-transparent border-none cursor-pointer shrink-0'
              onClick={onClose ?? (() => setCollapsed(true))}
              aria-label={onClose ? 'Close panel' : 'Collapse panel'}
            >
              {onClose ? <X size={15} /> : <PanelRightClose size={16} />}
            </button>

            <div className='flex items-center justify-center w-7 h-7 rounded-lg bg-red-500/12 border border-red-500/25 shrink-0'>
              <FileCode2 className='text-red-400' size={14} />
            </div>

            <div className='min-w-0 flex-1'>
              <div className='text-[12.5px] font-semibold text-zinc-100 truncate'>
                {artifact?.title || 'Generated Workspace'}
              </div>
              <div className='text-[10px] text-zinc-500 flex items-center gap-1.5'>
                <span>{files.length} {files.length === 1 ? 'file' : 'files'}</span>
                <span>•</span>
                <span className='text-red-400/90 uppercase tracking-wider font-medium'>
                  {tab === 'preview' && canPreview ? 'Live Preview' : 'Editor'}
                </span>
              </div>
            </div>
          </div>

          <div className='flex items-center gap-1.5 shrink-0'>
            {canPreview && (
              <div className='flex items-center gap-0.5 bg-[#121218] border border-white/[0.08] p-0.5 rounded-lg'>
                <button
                  type='button'
                  onClick={() => setTab('code')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-all duration-150 cursor-pointer border-none ${
                    tab === 'code'
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm shadow-red-950/60'
                      : 'bg-transparent text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  <Code2 size={12} /> Code
                </button>
                <button
                  type='button'
                  onClick={() => setTab('preview')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-all duration-150 cursor-pointer border-none ${
                    tab === 'preview'
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm shadow-red-950/60'
                      : 'bg-transparent text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  <Eye size={12} /> Preview
                </button>
              </div>
            )}

            {tab === 'code' && (
              <>
                <button
                  type='button'
                  onClick={handleCopy}
                  title='Copy active file'
                  aria-label='Copy active file'
                  className={`flex items-center gap-1 px-2 py-1.5 text-[11px] font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                    copied
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-white/[0.03] border-white/[0.07] text-zinc-400 hover:text-white hover:border-red-500/30'
                  }`}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span className='hidden xl:inline'>{copied ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  type='button'
                  onClick={handleDownload}
                  title='Download active file'
                  aria-label='Download active file'
                  className='flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.03] border border-white/[0.07] text-zinc-400 hover:text-white hover:border-red-500/30 transition-colors duration-150 cursor-pointer'
                >
                  <Download size={13} />
                </button>
              </>
            )}

            {!onClose && (
              <button
                type='button'
                onClick={() => setExpanded(prev => !prev)}
                title={expanded ? 'Compact width' : 'Expand studio width'}
                aria-label={expanded ? 'Compact studio width' : 'Expand studio width'}
                className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.03] border border-white/[0.07] text-zinc-400 hover:text-white hover:border-red-500/30 transition-colors duration-150 cursor-pointer'
              >
                {expanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              </button>
            )}
          </div>
        </div>

        {/* File Tabs Bar (Code Mode) */}
        {tab === 'code' && (
          <div className='flex items-center border-b border-white/[0.07] bg-[#0a0a0e] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0'>
            {files.map((f, index) => {
              const isSelected = safeIndex === index
              return (
                <button
                  type='button'
                  key={f?.name || index}
                  onClick={() => setActiveFile(index)}
                  className={`group relative flex items-center gap-2 px-3.5 py-2.5 text-[11.5px] font-medium whitespace-nowrap transition-colors duration-150 border-r border-white/[0.05] cursor-pointer ${
                    isSelected
                      ? 'bg-[#08080b] text-zinc-100'
                      : 'bg-transparent text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.02]'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${getFileDotColor(f?.name)}`} />
                  <span className='font-mono text-[11px]'>{f?.name}</span>
                  {isSelected && (
                    <div className='absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-500 via-rose-500 to-red-600' />
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* Main Studio Body */}
        <div className='flex-1 min-h-0 overflow-hidden flex flex-col'>
          {tab === 'preview' && canPreview ? (
            <motion.div
              key='preview-pane'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className='flex flex-col w-full h-full min-h-0'
            >
              {/* Browser Frame Toolbar */}
              <div className='h-10 px-3 bg-[#0c0c11] border-b border-white/[0.07] flex items-center justify-between gap-2 shrink-0'>
                <div className='flex items-center gap-2 min-w-0 flex-1'>
                  <div className='hidden sm:flex items-center gap-1.5 shrink-0'>
                    <span className='w-2.5 h-2.5 rounded-full bg-red-500/90' />
                    <span className='w-2.5 h-2.5 rounded-full bg-zinc-700' />
                    <span className='w-2.5 h-2.5 rounded-full bg-zinc-700' />
                  </div>
                  <div className='flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#070709] border border-white/[0.06] text-[11px] text-zinc-400 min-w-0 max-w-[230px] flex-1'>
                    <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0' />
                    <span className='truncate font-mono text-[10.5px]'>
                      preview://{htmlFile?.name || 'index.html'}
                    </span>
                  </div>
                </div>

                <div className='flex items-center gap-1 shrink-0'>
                  <div className='hidden sm:flex items-center gap-0.5 bg-[#070709] border border-white/[0.07] p-0.5 rounded-lg'>
                    {VIEWPORTS.map(({ id, label, icon: Icon }) => (
                      <button
                        type='button'
                        key={id}
                        onClick={() => setViewport(id)}
                        title={`${label} viewport`}
                        aria-label={`${label} viewport`}
                        className={`flex items-center justify-center w-6 h-6 rounded-md transition-colors duration-150 cursor-pointer border-none ${
                          viewport === id
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-transparent text-zinc-500 hover:text-zinc-200'
                        }`}
                      >
                        <Icon size={12} />
                      </button>
                    ))}
                  </div>

                  <button
                    type='button'
                    onClick={() => setPreviewKey(prev => prev + 1)}
                    title='Reload preview'
                    aria-label='Reload preview'
                    className='flex items-center justify-center w-7 h-7 rounded-lg bg-[#070709] border border-white/[0.07] text-zinc-400 hover:text-white hover:border-red-500/30 transition-colors cursor-pointer'
                  >
                    <RotateCw size={12} />
                  </button>

                  <button
                    type='button'
                    onClick={handleOpenExternalPreview}
                    title='Open preview in new tab'
                    aria-label='Open preview in new tab'
                    className='flex items-center justify-center w-7 h-7 rounded-lg bg-[#070709] border border-white/[0.07] text-zinc-400 hover:text-red-300 hover:border-red-500/30 transition-colors cursor-pointer'
                  >
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>

              {/* Preview Stage */}
              <div className='studio-grid-bg flex-1 min-h-0 overflow-auto p-3 flex items-stretch justify-center'>
                <div
                  className='h-full transition-all duration-250 ease-out rounded-xl overflow-hidden border border-white/[0.1] shadow-[0_18px_50px_rgba(0,0,0,0.65)] bg-white'
                  style={{
                    width: activeViewport.width,
                    maxWidth: '100%'
                  }}
                >
                  <iframe
                    key={previewKey}
                    title='preview'
                    srcDoc={previewDoc}
                    sandbox='allow-scripts'
                    className='w-full h-full border-0 bg-white'
                  />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key='code-pane'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className='flex flex-col w-full h-full min-h-0'
            >
              <div className='flex-1 min-h-0'>
                <Editor
                  theme='hivemind-crimson'
                  beforeMount={defineCrimsonTheme}
                  language={language}
                  value={file?.content || ''}
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    fontSize: 13,
                    fontFamily: 'JetBrains Mono, Fira Code, ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontLigatures: true,
                    wordWrap: wordWrap ? 'on' : 'off',
                    automaticLayout: true,
                    scrollBeyondLastLine: false,
                    padding: { top: 14, bottom: 14 },
                    lineNumbers: 'on',
                    renderLineHighlight: 'line',
                    smoothScrolling: true,
                    cursorBlinking: 'smooth'
                  }}
                />
              </div>

              {/* Studio Footer Bar */}
              <div className='h-7 px-3.5 border-t border-white/[0.07] bg-[#0a0a0e] flex items-center justify-between text-[10.5px] text-zinc-500 shrink-0'>
                <div className='flex items-center gap-2.5'>
                  <span className='uppercase tracking-wider font-semibold text-red-400/90'>
                    {language}
                  </span>
                  <span>•</span>
                  <span>{lineCount} lines</span>
                  <span className='hidden sm:inline'>•</span>
                  <span className='hidden sm:inline'>{charCount} chars</span>
                </div>
                <button
                  type='button'
                  onClick={() => setWordWrap(prev => !prev)}
                  className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] transition-colors cursor-pointer border-none ${
                    wordWrap
                      ? 'bg-red-500/12 text-red-300'
                      : 'bg-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <WrapText size={11} />
                  Wrap {wordWrap ? 'On' : 'Off'}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    )
  }

  const desktopWidth = collapsed ? 48 : expanded ? 620 : 460

  return (
    <>
      <button
        type='button'
        onClick={() => setMobileOpen(true)}
        className='lg:hidden fixed bottom-24 right-4 z-40 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-[12px] font-medium shadow-lg shadow-red-950/60 border border-red-400/20 cursor-pointer transition-all duration-150'
      >
        <Code2 size={14} />
        {canPreview ? 'Code & Preview' : 'View Code'}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className='lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm'
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className='lg:hidden fixed inset-y-0 right-0 z-50 w-[92vw] max-w-[460px] border-l border-white/[0.08] overflow-hidden shadow-2xl'
            >
              {renderPanelContent(() => setMobileOpen(false))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ width: 460 }}
        animate={{ width: desktopWidth }}
        transition={{
          duration: 0.25,
          ease: easeInOut
        }}
        className='artifact-panel hidden lg:flex h-full border-l border-white/[0.07] flex-col overflow-hidden shrink-0'
      >
        {renderPanelContent()}
      </motion.div>
    </>
  )
}

export default Artifact
