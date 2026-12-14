import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Eye,
  FileText,
  Globe,
  Image,
  Layers,
  MessageSquare,
  Monitor,
  Play,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Zap
} from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import HiveMindLogo from './HiveMindLogo'

const capabilities = [
  'Multi-Agent Routing',
  'Monaco Crimson Editor',
  'Live Responsive Sandbox',
  'PDF & Vision Parsing',
  'Real-Time Web Search',
  'Voice Dictation Ready'
]

const agentCards = [
  {
    name: 'Auto',
    badge: 'Orchestrator',
    description: 'Reads your intent in milliseconds and dispatches the sharpest specialized agent automatically.',
    icon: Zap,
    prompt: 'Help me design and plan a modern full-stack web application.',
    featured: true
  },
  {
    name: 'Coding',
    badge: 'Live Artifacts',
    description: 'Synthesizes multi-file HTML, CSS, JS, and backend architectures with instant browser previews.',
    icon: Code2,
    prompt: 'Build a sleek dark-themed analytics dashboard with interactive metrics in HTML, CSS, and JS.'
  },
  {
    name: 'Chat',
    badge: 'Deep Reasoning',
    description: 'Your high-bandwidth partner for system architecture, product strategy, and sharp technical writing.',
    icon: MessageSquare,
    prompt: 'Help me brainstorm 5 unique AI SaaS product concepts with clear monetization paths.'
  },
  {
    name: 'PDF',
    badge: 'Doc Intelligence',
    description: 'Drop dense papers, contracts, or specs—extract executive summaries and answers in seconds.',
    icon: FileText,
    prompt: 'Summarize the key findings, risks, and action items from my uploaded document.'
  },
  {
    name: 'PPT',
    badge: 'Deck Architect',
    description: 'Transform rough bullet points into structured slide narratives, titles, and speaker cues.',
    icon: Presentation,
    prompt: 'Create a 10-slide investor pitch deck outline for an AI developer platform.'
  },
  {
    name: 'Vision',
    badge: 'Visual Analysis',
    description: 'Inspect UI screenshots, system diagrams, and photography with pixel-level precision.',
    icon: Image,
    prompt: 'Analyze the visual hierarchy, contrast, and UX improvements for this interface.'
  },
  {
    name: 'Search',
    badge: 'Live Web',
    description: 'Grounded in real-time web intelligence, fresh documentation, and verified sources.',
    icon: Globe,
    prompt: 'Research the latest best practices for React 19 performance and modern state management.'
  }
]

const workflowSteps = [
  {
    step: '01',
    title: 'Prompt Naturally or Lock a Mode',
    description: 'Let Auto route your request seamlessly, or pick Coding, PDF, Vision, PPT, or Search directly.'
  },
  {
    step: '02',
    title: 'Generate Clean Multi-File Artifacts',
    description: 'Inspect syntax-highlighted code blocks in chat or open full projects inside the crimson Monaco editor.'
  },
  {
    step: '03',
    title: 'Preview, Resize & Ship Instantly',
    description: 'Verify live UI across desktop, tablet, and mobile frames, then copy or download files in one click.'
  }
]

const starterTemplates = [
  {
    title: 'Obsidian SaaS Landing Page',
    agent: 'Coding',
    tag: 'HTML • CSS • JS',
    summary: 'Responsive hero, feature bento grid, and interactive pricing toggle.',
    prompt: 'Build a responsive SaaS landing page with a black and crimson hero section, feature bento grid, and pricing toggle.'
  },
  {
    title: 'Fault-Tolerant API Blueprint',
    agent: 'Chat',
    tag: 'System Design',
    summary: 'Microservices topology with rate limiting, JWT auth, and Redis caching.',
    prompt: 'Design a scalable microservices API architecture with rate limiting, JWT auth, and Redis caching.'
  },
  {
    title: 'Series-A Investor Narrative',
    agent: 'PPT',
    tag: 'Deck Outline',
    summary: 'Crisp 8-slide arc covering problem, moat, traction, and roadmap.',
    prompt: 'Outline a crisp 8-slide product launch presentation covering problem, solution, traction, and roadmap.'
  },
  {
    title: 'Vector Database Benchmarks',
    agent: 'Search',
    tag: 'Live Research',
    summary: 'Compare latency, indexing, and production trade-offs across top engines.',
    prompt: 'Research and compare the top open-source vector databases and their production trade-offs.'
  }
]

const sampleFiles = {
  'index.html': [
    { num: '01', text: '<section class="hive-hero">', color: 'text-red-400' },
    { num: '02', text: '  <span class="badge">LIVE STUDIO</span>', color: 'text-amber-200' },
    { num: '03', text: '  <h1>Command seven AI minds.</h1>', color: 'text-zinc-100' },
    { num: '04', text: '  <p>From prompt to interactive preview.</p>', color: 'text-zinc-400' },
    { num: '05', text: '  <button id="deploy">Launch Build</button>', color: 'text-rose-300' },
    { num: '06', text: '</section>', color: 'text-red-400' }
  ],
  'style.css': [
    { num: '01', text: '.hive-hero {', color: 'text-red-400' },
    { num: '02', text: '  background: radial-gradient(#26090e, #060608);', color: 'text-rose-300' },
    { num: '03', text: '  border: 1px solid rgba(239, 68, 68, 0.3);', color: 'text-amber-200' },
    { num: '04', text: '  border-radius: 18px;', color: 'text-zinc-300' },
    { num: '05', text: '  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);', color: 'text-zinc-400' },
    { num: '06', text: '}', color: 'text-red-400' }
  ]
}

function LandingHome({ userData, onEnterWorkspace, onLaunchWithPrompt, onOpenLogin }) {
  const [demoTab, setDemoTab] = useState('preview')
  const [demoFile, setDemoFile] = useState('index.html')
  const [demoDevice, setDemoDevice] = useState('desktop')
  const [demoMetric, setDemoMetric] = useState(98.4)

  const handlePrimaryAction = () => {
    if (userData) {
      onEnterWorkspace()
    } else {
      onOpenLogin()
    }
  }

  return (
    <div className='relative h-screen w-full overflow-y-auto bg-[#050507] text-zinc-100 [scrollbar-width:thin] [scrollbar-color:rgba(239,68,68,0.35)_transparent]'>
      {/* Atmospheric Grid & Radial Crimson Glows */}
      <div
        aria-hidden='true'
        className='hero-grid-bg pointer-events-none fixed inset-x-0 top-0 h-[620px]'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_62%_48%_at_50%_-8%,rgba(220,38,38,0.24),transparent_72%)]'
      />

      {/* Sticky Glass Navbar */}
      <header className='sticky top-0 z-30 border-b border-white/[0.07] bg-[#060608]/80 backdrop-blur-xl'>
        <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8'>
          <div className='flex items-center gap-3'>
            <HiveMindLogo size={32} showGlow />
            <div className='flex items-center gap-2'>
              <span className='text-[16px] font-bold tracking-tight text-white'>Hive Mind</span>
              <span className='hidden sm:inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-300'>
                AI Studio
              </span>
            </div>
          </div>

          <nav className='hidden md:flex items-center gap-8 text-[13px] font-medium text-zinc-400'>
            <a href='#agents' className='hover:text-white transition-colors'>Agents</a>
            <a href='#workflow' className='hover:text-white transition-colors'>Workflow</a>
            <a href='#studio' className='hover:text-white transition-colors'>Code Studio</a>
            <a href='#templates' className='hover:text-white transition-colors'>Blueprints</a>
            <a href='#plans' className='hover:text-white transition-colors'>Plans</a>
          </nav>

          <div className='flex items-center gap-3'>
            <button
              type='button'
              onClick={handlePrimaryAction}
              className='inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 px-4 py-2 text-[13px] font-semibold text-white shadow-lg shadow-red-950/60 border border-red-400/25 transition-all cursor-pointer'
            >
              {userData ? 'Open Studio' : 'Get Started'}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      <main className='relative z-10'>
        {/* Hero Section */}
        <section className='mx-auto max-w-6xl px-5 pt-14 pb-12 md:px-8 md:pt-20 md:pb-20'>
          <div className='grid items-center gap-12 lg:grid-cols-12'>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className='lg:col-span-6'
            >
              <div className='inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-red-300 shadow-[0_0_24px_rgba(239,68,68,0.16)]'>
                <span className='h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]' />
                Autonomous Multi-Agent Workspace
              </div>

              <h1 className='mt-6 text-[38px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.04] tracking-[-0.045em] bg-gradient-to-br from-white via-zinc-100 to-red-300 bg-clip-text text-transparent'>
                Command seven AI minds. Ship from prompt to preview.
              </h1>

              <p className='mt-5 max-w-xl text-[15.5px] leading-relaxed text-zinc-400'>
                Research the web, dissect documents, reason through complex architectures, and watch multi-file code render live—inside one precision-crafted obsidian studio.
              </p>

              <div className='mt-8 flex flex-wrap items-center gap-3.5'>
                <button
                  type='button'
                  onClick={handlePrimaryAction}
                  className='inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_12px_34px_rgba(220,38,38,0.38)] border border-red-400/25 transition-all cursor-pointer'
                >
                  {userData ? 'Enter the Studio' : 'Start Building Free'}
                  <ArrowRight size={16} />
                </button>

                <button
                  type='button'
                  onClick={() =>
                    onLaunchWithPrompt(
                      'Coding',
                      'Build a sleek black and crimson developer portfolio with smooth animations.'
                    )
                  }
                  className='inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] hover:border-red-500/45 hover:bg-red-500/10 px-5 py-3.5 text-[14px] font-medium text-zinc-200 transition-all cursor-pointer'
                >
                  <Play size={14} className='text-red-400 fill-red-400/30' />
                  Try Live Coding
                </button>
              </div>

              <div className='mt-9 grid grid-cols-3 gap-5 border-t border-white/[0.08] pt-6 max-w-md'>
                <div>
                  <div className='text-2xl font-bold text-white tracking-tight'>7x</div>
                  <div className='text-[11.5px] text-zinc-500 mt-0.5'>Specialized agents</div>
                </div>
                <div>
                  <div className='text-2xl font-bold text-white tracking-tight'>Live</div>
                  <div className='text-[11.5px] text-zinc-500 mt-0.5'>Monaco + sandbox</div>
                </div>
                <div>
                  <div className='text-2xl font-bold text-red-400 tracking-tight'>100</div>
                  <div className='text-[11.5px] text-zinc-500 mt-0.5'>Free starter credits</div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Hero Studio Window */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='lg:col-span-6'
            >
              <div className='relative overflow-hidden rounded-2xl border border-red-500/30 bg-[#08080c] shadow-[0_32px_90px_rgba(0,0,0,0.8),0_0_60px_rgba(220,38,38,0.14)]'>
                {/* Top Studio Chrome */}
                <div className='flex items-center justify-between border-b border-white/[0.07] bg-[#0e0e14] px-4 py-3'>
                  <div className='flex items-center gap-2.5'>
                    <div className='flex items-center gap-1.5'>
                      <span className='h-2.5 w-2.5 rounded-full bg-red-500' />
                      <span className='h-2.5 w-2.5 rounded-full bg-zinc-700' />
                      <span className='h-2.5 w-2.5 rounded-full bg-zinc-700' />
                    </div>
                    <div className='hidden sm:flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-[#070709] px-2.5 py-1 text-[10.5px] font-mono text-zinc-400'>
                      <span className='h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse' />
                      hivemind://studio-preview
                    </div>
                  </div>

                  <div className='flex items-center gap-2'>
                    {demoTab === 'preview' && (
                      <div className='hidden sm:flex items-center gap-0.5 rounded-lg border border-white/[0.07] bg-[#070709] p-0.5'>
                        <button
                          type='button'
                          onClick={() => setDemoDevice('desktop')}
                          aria-label='Desktop preview'
                          className={`flex h-6 w-6 items-center justify-center rounded-md border-none cursor-pointer transition-colors ${
                            demoDevice === 'desktop'
                              ? 'bg-red-500/20 text-red-300'
                              : 'bg-transparent text-zinc-500 hover:text-white'
                          }`}
                        >
                          <Monitor size={12} />
                        </button>
                        <button
                          type='button'
                          onClick={() => setDemoDevice('mobile')}
                          aria-label='Mobile preview'
                          className={`flex h-6 w-6 items-center justify-center rounded-md border-none cursor-pointer transition-colors ${
                            demoDevice === 'mobile'
                              ? 'bg-red-500/20 text-red-300'
                              : 'bg-transparent text-zinc-500 hover:text-white'
                          }`}
                        >
                          <Smartphone size={12} />
                        </button>
                      </div>
                    )}

                    <div className='flex items-center gap-0.5 rounded-lg border border-white/[0.08] bg-[#070709] p-0.5'>
                      <button
                        type='button'
                        onClick={() => setDemoTab('code')}
                        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer border-none transition-all ${
                          demoTab === 'code'
                            ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white'
                            : 'bg-transparent text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Code2 size={12} /> Code
                      </button>
                      <button
                        type='button'
                        onClick={() => setDemoTab('preview')}
                        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer border-none transition-all ${
                          demoTab === 'preview'
                            ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white'
                            : 'bg-transparent text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Eye size={12} /> Preview
                      </button>
                    </div>
                  </div>
                </div>

                {/* File Strip when in Code Tab */}
                {demoTab === 'code' && (
                  <div className='flex items-center border-b border-white/[0.06] bg-[#0b0b10]'>
                    {Object.keys(sampleFiles).map(fname => (
                      <button
                        type='button'
                        key={fname}
                        onClick={() => setDemoFile(fname)}
                        className={`relative flex items-center gap-2 px-4 py-2 text-[11px] font-mono border-r border-white/[0.05] cursor-pointer transition-colors ${
                          demoFile === fname
                            ? 'bg-[#07070a] text-white'
                            : 'bg-transparent text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            fname.endsWith('.html') ? 'bg-orange-400' : 'bg-rose-400'
                          }`}
                        />
                        {fname}
                        {demoFile === fname && (
                          <span className='absolute inset-x-0 bottom-0 h-[2px] bg-red-500' />
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* Body */}
                <div className='min-h-[310px]'>
                  {demoTab === 'code' ? (
                    <div className='bg-[#07070a] p-5 font-mono text-[12.5px] leading-7'>
                      {sampleFiles[demoFile].map(line => (
                        <div key={line.num} className='flex gap-4'>
                          <span className='select-none text-zinc-600'>{line.num}</span>
                          <span className={line.color}>{line.text}</span>
                        </div>
                      ))}
                      <div className='mt-6 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10.5px] text-zinc-500'>
                        <span className='text-red-400 font-semibold uppercase tracking-wider'>
                          hivemind-crimson theme
                        </span>
                        <span>6 lines • Read-only preview</span>
                      </div>
                    </div>
                  ) : (
                    <div className='studio-grid-bg flex min-h-[310px] items-center justify-center p-5'>
                      <div
                        className='transition-all duration-250 rounded-2xl border border-red-500/30 bg-gradient-to-br from-[#180a0e] via-[#0e0a0c] to-[#08080b] p-5 shadow-2xl'
                        style={{ width: demoDevice === 'mobile' ? '280px' : '100%', maxWidth: '400px' }}
                      >
                        <div className='flex items-center justify-between'>
                          <span className='inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-red-300'>
                            <span className='h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse' />
                            CODING AGENT
                          </span>
                          <span className='text-[11px] font-mono text-zinc-400'>
                            Build ready • 0.4s
                          </span>
                        </div>

                        <h3 className='mt-4 text-[17px] font-semibold text-white tracking-tight'>
                          Live Artifact Telemetry
                        </h3>
                        <p className='mt-1 text-xs leading-relaxed text-zinc-400'>
                          Generated HTML, CSS &amp; JS rendered safely inside your workspace pane.
                        </p>

                        <div className='mt-5 flex items-end justify-between'>
                          <div>
                            <div className='text-[10px] uppercase tracking-wider text-zinc-500'>
                              Execution Confidence
                            </div>
                            <div className='text-3xl font-bold text-red-400'>
                              {demoMetric.toFixed(1)}%
                            </div>
                          </div>
                          <button
                            type='button'
                            onClick={() =>
                              setDemoMetric(v => (v >= 99.6 ? 94.2 : +(v + 1.1).toFixed(1)))
                            }
                            className='rounded-lg border border-red-500/35 bg-red-500/15 px-3 py-1.5 text-[11px] font-semibold text-red-200 hover:bg-red-500/25 cursor-pointer transition-colors'
                          >
                            Simulate Run
                          </button>
                        </div>

                        <div className='mt-3 h-2 overflow-hidden rounded-full bg-white/[0.08]'>
                          <div
                            className='h-full rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-red-400 transition-all duration-300'
                            style={{ width: `${demoMetric}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Capability Ribbon */}
          <div className='mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-white/[0.06] py-4 text-[11.5px] font-medium text-zinc-400'>
            {capabilities.map(item => (
              <span key={item} className='inline-flex items-center gap-2'>
                <span className='h-1.5 w-1.5 rounded-full bg-red-500/80' />
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Specialized Agents Section */}
        <section id='agents' className='mx-auto max-w-6xl px-5 py-14 md:px-8'>
          <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9'>
            <div>
              <span className='text-[11px] font-semibold uppercase tracking-[0.18em] text-red-400'>
                Multi-Agent Intelligence
              </span>
              <h2 className='mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white'>
                Precision-tuned minds for every workflow.
              </h2>
            </div>
            <p className='text-xs sm:text-sm text-zinc-400 max-w-sm'>
              Click any agent card to launch the workspace with that mode armed and ready.
            </p>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {agentCards.map(({ name, badge, description, icon: Icon, prompt, featured }) => (
              <button
                type='button'
                key={name}
                onClick={() => onLaunchWithPrompt(name, prompt)}
                className={`group text-left rounded-2xl border p-5 transition-all duration-200 cursor-pointer ${
                  featured
                    ? 'border-red-500/35 bg-gradient-to-br from-[#190a0e] via-[#0e0a0d] to-[#0a0a0e] hover:border-red-500/60 shadow-lg shadow-red-950/20'
                    : 'border-white/[0.08] bg-[#0a0a0e] hover:border-red-500/40 hover:bg-gradient-to-br hover:from-[#150b0e] hover:to-[#0a0a0e]'
                }`}
              >
                <div className='flex items-center justify-between'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/12 text-red-400 group-hover:scale-105 transition-transform'>
                    <Icon size={18} />
                  </div>
                  <span className='rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-medium text-zinc-400 group-hover:border-red-500/30 group-hover:text-red-300'>
                    {badge}
                  </span>
                </div>

                <h3 className='mt-4 text-[16px] font-semibold text-white'>{name} Agent</h3>
                <p className='mt-1.5 text-[12.5px] leading-relaxed text-zinc-400'>
                  {description}
                </p>

                <div className='mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-red-400 group-hover:translate-x-0.5 transition-transform'>
                  Launch {name} <ArrowRight size={13} />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3-Step Workflow Section */}
        <section id='workflow' className='mx-auto max-w-6xl px-5 py-12 md:px-8'>
          <div className='mb-8 text-center'>
            <span className='text-[11px] font-semibold uppercase tracking-[0.18em] text-red-400'>
              Built for Velocity
            </span>
            <h2 className='mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white'>
              Idea to live interface in three steps.
            </h2>
          </div>

          <div className='grid gap-4 md:grid-cols-3'>
            {workflowSteps.map(item => (
              <div
                key={item.step}
                className='relative rounded-2xl border border-white/[0.08] bg-[#0a0a0e] p-6'
              >
                <span className='inline-flex items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 font-mono text-xs font-bold text-red-400'>
                  {item.step}
                </span>
                <h3 className='mt-4 text-[16px] font-semibold text-white'>{item.title}</h3>
                <p className='mt-2 text-[12.5px] leading-relaxed text-zinc-400'>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Code & Preview Studio Spotlight */}
        <section id='studio' className='mx-auto max-w-6xl px-5 py-12 md:px-8'>
          <div className='rounded-3xl border border-red-500/25 bg-gradient-to-br from-[#14090c] via-[#0a0a0e] to-[#08080b] p-7 md:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]'>
            <div className='grid gap-8 lg:grid-cols-12 items-center'>
              <div className='lg:col-span-6'>
                <div className='inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-red-300'>
                  <Terminal size={12} /> Code &amp; Preview Studio
                </div>
                <h2 className='mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-white'>
                  Your editor and browser, fused into one pane.
                </h2>
                <p className='mt-3 text-[13.5px] leading-relaxed text-zinc-400'>
                  Stop bouncing between chat tabs and local sandboxes. Hive Mind opens generated web projects inside a bespoke dark-crimson IDE with instant live rendering.
                </p>

                <ul className='mt-6 space-y-3 text-[13px] text-zinc-300'>
                  <li className='flex items-center gap-2.5'>
                    <Check size={15} className='text-red-400 shrink-0' />
                    Custom <span className='font-mono text-red-300'>hivemind-crimson</span> Monaco syntax theme
                  </li>
                  <li className='flex items-center gap-2.5'>
                    <Check size={15} className='text-red-400 shrink-0' />
                    Desktop, Tablet &amp; Mobile viewport switcher with instant reload
                  </li>
                  <li className='flex items-center gap-2.5'>
                    <Check size={15} className='text-red-400 shrink-0' />
                    One-click file copy, download, word-wrap toggle, and new-tab export
                  </li>
                </ul>
              </div>

              <div className='lg:col-span-6 grid grid-cols-2 gap-3.5'>
                <div className='rounded-2xl border border-white/[0.08] bg-[#0b0b10] p-4 hover:border-red-500/30 transition-colors'>
                  <Monitor size={20} className='text-red-400' />
                  <h4 className='mt-3 text-sm font-semibold text-white'>Multi-Viewport</h4>
                  <p className='mt-1 text-xs text-zinc-400'>Validate responsive layouts across desktop, tablet, and phone frames.</p>
                </div>
                <div className='rounded-2xl border border-white/[0.08] bg-[#0b0b10] p-4 hover:border-red-500/30 transition-colors'>
                  <Layers size={20} className='text-red-400' />
                  <h4 className='mt-3 text-sm font-semibold text-white'>Multi-File Tabs</h4>
                  <p className='mt-1 text-xs text-zinc-400'>Navigate cleanly across HTML, CSS, JavaScript, and backend files.</p>
                </div>
                <div className='rounded-2xl border border-white/[0.08] bg-[#0b0b10] p-4 hover:border-red-500/30 transition-colors'>
                  <Cpu size={20} className='text-red-400' />
                  <h4 className='mt-3 text-sm font-semibold text-white'>Voice &amp; Files</h4>
                  <p className='mt-1 text-xs text-zinc-400'>Dictate prompts hands-free or attach PDFs and images directly.</p>
                </div>
                <div className='rounded-2xl border border-white/[0.08] bg-[#0b0b10] p-4 hover:border-red-500/30 transition-colors'>
                  <ShieldCheck size={20} className='text-red-400' />
                  <h4 className='mt-3 text-sm font-semibold text-white'>Sandboxed Run</h4>
                  <p className='mt-1 text-xs text-zinc-400'>Previews execute inside isolated browser frames for safe iteration.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Starter Blueprints */}
        <section id='templates' className='mx-auto max-w-6xl px-5 py-12 md:px-8'>
          <div className='mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3'>
            <div>
              <span className='text-[11px] font-semibold uppercase tracking-[0.18em] text-red-400'>
                Instant Launchers
              </span>
              <h2 className='mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white'>
                Start faster with curated blueprints.
              </h2>
            </div>
            <span className='text-xs text-zinc-500'>Click any card to pre-fill the studio</span>
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            {starterTemplates.map(item => (
              <button
                type='button'
                key={item.title}
                onClick={() => onLaunchWithPrompt(item.agent, item.prompt)}
                className='group flex items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0a0a0e] p-5 text-left hover:border-red-500/45 hover:bg-[#120b0d] transition-all cursor-pointer'
              >
                <div>
                  <div className='flex items-center gap-2'>
                    <span className='rounded-md bg-red-500/15 border border-red-500/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-300'>
                      {item.agent}
                    </span>
                    <span className='text-[11px] text-zinc-500'>{item.tag}</span>
                  </div>
                  <h3 className='mt-3 text-[15.5px] font-semibold text-white'>{item.title}</h3>
                  <p className='mt-1 text-xs text-zinc-400 leading-relaxed'>{item.summary}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className='shrink-0 text-zinc-600 group-hover:text-red-400 transition-colors mt-1'
                />
              </button>
            ))}
          </div>
        </section>

        {/* Plans Strip */}
        <section id='plans' className='mx-auto max-w-6xl px-5 py-14 md:px-8'>
          <div className='text-center mb-10'>
            <span className='text-[11px] font-semibold uppercase tracking-[0.18em] text-red-400'>
              Simple Credit Plans
            </span>
            <h2 className='mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white'>
              Start free. Scale when you ship big.
            </h2>
          </div>

          <div className='grid gap-5 md:grid-cols-3'>
            <div className='rounded-2xl border border-white/[0.08] bg-[#0a0a0e] p-6 flex flex-col'>
              <div className='text-sm font-semibold text-zinc-300'>Free</div>
              <div className='mt-2 text-3xl font-bold text-white'>₹0</div>
              <p className='mt-1 text-xs text-zinc-500'>100 starter credits included</p>
              <ul className='mt-5 space-y-2.5 text-xs text-zinc-400 flex-1'>
                <li className='flex items-center gap-2'><Check size={13} className='text-red-400' /> Access all 7 AI modes</li>
                <li className='flex items-center gap-2'><Check size={13} className='text-red-400' /> Live code &amp; preview studio</li>
              </ul>
              <button
                type='button'
                onClick={handlePrimaryAction}
                className='mt-6 w-full rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] py-2.5 text-xs font-semibold text-white cursor-pointer transition-colors'
              >
                {userData ? 'Open Studio' : 'Start Free'}
              </button>
            </div>

            <div className='rounded-2xl border border-white/[0.1] bg-[#0d0d12] p-6 flex flex-col'>
              <div className='text-sm font-semibold text-zinc-200'>Starter</div>
              <div className='mt-2 text-3xl font-bold text-red-400'>₹199</div>
              <p className='mt-1 text-xs text-zinc-500'>500 workspace credits</p>
              <ul className='mt-5 space-y-2.5 text-xs text-zinc-400 flex-1'>
                <li className='flex items-center gap-2'><Check size={13} className='text-red-400' /> Priority multi-agent routing</li>
                <li className='flex items-center gap-2'><Check size={13} className='text-red-400' /> PDF, Vision &amp; Web Search</li>
              </ul>
              <button
                type='button'
                onClick={handlePrimaryAction}
                className='mt-6 w-full rounded-xl border border-red-500/30 bg-red-500/12 hover:bg-red-500/20 py-2.5 text-xs font-semibold text-red-200 cursor-pointer transition-colors'
              >
                {userData ? 'Manage in Studio' : 'Get Starter'}
              </button>
            </div>

            <div className='rounded-2xl border border-red-500/45 bg-gradient-to-b from-[#1a0a0e] to-[#0a0a0e] p-6 flex flex-col shadow-xl shadow-red-950/35'>
              <div className='flex items-center justify-between'>
                <span className='text-sm font-semibold text-white flex items-center gap-1.5'>
                  <Sparkles size={14} className='text-red-400' /> Pro
                </span>
                <span className='rounded-full bg-red-500/20 border border-red-500/30 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-red-300'>
                  Most Popular
                </span>
              </div>
              <div className='mt-2 text-3xl font-bold text-red-400'>₹499</div>
              <p className='mt-1 text-xs text-zinc-400'>1000 workspace credits</p>
              <ul className='mt-5 space-y-2.5 text-xs text-zinc-300 flex-1'>
                <li className='flex items-center gap-2'><Check size={13} className='text-red-400' /> Full-scale coding &amp; artifact builds</li>
                <li className='flex items-center gap-2'><Check size={13} className='text-red-400' /> Unlimited conversation history</li>
              </ul>
              <button
                type='button'
                onClick={handlePrimaryAction}
                className='mt-6 w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 py-2.5 text-xs font-semibold text-white border border-red-400/25 cursor-pointer transition-all'
              >
                {userData ? 'Upgrade in Studio' : 'Go Pro'}
              </button>
            </div>
          </div>
        </section>

        {/* Closing CTA Banner */}
        <section className='mx-auto max-w-6xl px-5 pb-16 pt-4 md:px-8'>
          <div className='relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-r from-[#1a090d] via-[#0e090b] to-[#14090c] px-6 py-10 md:px-12 md:py-12 text-center'>
            <div className='mx-auto max-w-2xl'>
              <div className='inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-400'>
                <HiveMindLogo size={20} /> Ready to create?
              </div>
              <h2 className='mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-white'>
                Step inside the Hive Mind studio.
              </h2>
              <p className='mt-3 text-sm text-zinc-400'>
                Launch your first conversation with 100 free credits—write code, analyze documents, and preview ideas live.
              </p>
              <button
                type='button'
                onClick={handlePrimaryAction}
                className='mt-7 inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(220,38,38,0.4)] border border-red-400/25 cursor-pointer transition-all'
              >
                {userData ? 'Open Workspace' : 'Continue with Google'}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='border-t border-white/[0.07] bg-[#060608] py-8 px-5 md:px-8'>
        <div className='mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4'>
          <div className='flex items-center gap-2.5'>
            <HiveMindLogo size={24} />
            <span className='text-sm font-semibold text-white'>Hive Mind</span>
            <span className='text-xs text-zinc-600'>•</span>
            <span className='text-xs text-zinc-500'>Multi-Agent AI Workspace</span>
          </div>

          <div className='flex items-center gap-5 text-xs text-zinc-500'>
            <span>Obsidian &amp; Crimson Edition</span>
            <button
              type='button'
              onClick={handlePrimaryAction}
              className='text-red-400 hover:text-red-300 font-medium bg-transparent border-none cursor-pointer'
            >
              {userData ? 'Return to Studio →' : 'Sign in →'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingHome
