import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Zap, Play, Shield, Brain, Mic, Eye, Activity, Bell, Navigation, Cpu } from 'lucide-react'
import NeuralBackground from '../animations/NeuralBackground'
import AIEye from '../components/AIEye'
import Navbar from '../components/Navbar'
import Waveform from '../animations/Waveform'

const features = [
  {
    icon: Eye,
    title: 'Real-Time Detection',
    desc: 'Identifies objects, people, and scenes instantly with sub-100ms inference using YOLOv8m.',
    color: '#00BFFF',
    tag: 'VISION',
  },
  {
    icon: Mic,
    title: 'Voice Assistance',
    desc: 'Context-aware speech feedback announces detected objects with intelligent cooldown logic.',
    color: '#38BDF8',
    tag: 'AUDIO',
  },
  {
    icon: Bell,
    title: 'Smart AI Alerts',
    desc: 'Priority-ranked alerts for critical objects. Stay informed without information overload.',
    color: '#14B8A6',
    tag: 'ALERTS',
  },
  {
    icon: Brain,
    title: 'Context Awareness',
    desc: 'Understands scene context to deliver meaningful, human-centered intelligence.',
    color: '#818CF8',
    tag: 'AI',
  },
  {
    icon: Navigation,
    title: 'Accessibility Support',
    desc: 'Designed to empower visually impaired users with real-time environmental awareness.',
    color: '#60A5FA',
    tag: 'SUPPORT',
  },
  {
    icon: Cpu,
    title: 'Neural Tracking',
    desc: 'Persistent object tracking across frames for continuous spatial understanding.',
    color: '#F472B6',
    tag: 'TRACKING',
  },
]

const steps = [
  { icon: Eye, title: 'Capture', desc: 'Camera streams your environment in real time at full HD.', color: '#00BFFF', num: '01' },
  { icon: Brain, title: 'Detect', desc: 'YOLOv8m AI identifies and classifies every object in frame.', color: '#38BDF8', num: '02' },
  { icon: Mic, title: 'Announce', desc: 'Context-aware voice feedback describes what matters most.', color: '#14B8A6', num: '03' },
]

const stats = [
  { value: '55ms', label: 'Avg Inference Time', icon: Zap, color: '#00BFFF' },
  { value: '50+', label: 'Object Categories', icon: Eye, color: '#38BDF8' },
  { value: '98%+', label: 'Detection Accuracy', icon: Activity, color: '#14B8A6' },
  { value: '100%', label: 'On-Device Privacy', icon: Shield, color: '#818CF8' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroY = useTransform(scrollY, [0, 400], [0, -60])

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#020b18' }}>
      <NeuralBackground />

      {/* Deep neural grid */}
      <div className="neural-grid absolute inset-0 pointer-events-none z-[1]" />

      {/* Radial gradient center glow */}
      <div
        className="absolute pointer-events-none z-[1]"
        style={{
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '700px',
          background: 'radial-gradient(ellipse, rgba(0,191,255,0.07) 0%, rgba(0,80,160,0.04) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <div className="relative z-10">
        <Navbar />

        {/* ===================== HERO ===================== */}
        <motion.section
          ref={heroRef}
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative flex flex-col items-center justify-center min-h-screen pt-16 pb-10 px-6 text-center"
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full mb-10"
            style={{
              background: 'rgba(0,191,255,0.08)',
              border: '1px solid rgba(0,191,255,0.25)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-[#00BFFF]"
              animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-[#00BFFF] text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: 'Space Grotesk' }}>
              AI Vision System • Online
            </span>
            <motion.div
              className="w-2 h-2 rounded-full bg-[#00BFFF]"
              animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.75 }}
            />
          </motion.div>

          {/* AI Eye — center hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="float-anim mb-8"
          >
            <AIEye size={340} />
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-4"
          >
            <h1
              className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              <span className="text-white">NEURO</span>
              <span className="text-white">VISION</span>{' '}
              <motion.span
                className="text-[#00BFFF] glow-text"
                animate={{ opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                AI
              </motion.span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mb-3"
          >
            <p
              className="text-2xl sm:text-3xl font-semibold text-white/90 tracking-wide"
              style={{ fontFamily: 'Space Grotesk' }}
            >
              AI Eyes That{' '}
              <span className="text-[#38BDF8] glow-text-sm">Understand the World.</span>
            </p>
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="max-w-xl text-base text-slate-400 leading-relaxed mb-10"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            Real-time intelligent object detection with neural awareness, adaptive vision,
            and instant contextual feedback — powered by YOLOv8m.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="flex flex-wrap gap-4 justify-center mb-10"
          >
            <motion.button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-black text-base"
              style={{
                background: 'linear-gradient(135deg, #00BFFF 0%, #0090cc 100%)',
                boxShadow: '0 0 30px #00BFFF55, 0 0 60px #00BFFF22',
                fontFamily: 'Space Grotesk',
              }}
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px #00BFFF99, 0 0 80px #00BFFF33' }}
              whileTap={{ scale: 0.96 }}
            >
              <Zap className="w-4 h-4" />
              Start Live Detection
            </motion.button>

            <motion.button
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-[#00BFFF] text-base"
              style={{
                background: 'rgba(0,191,255,0.06)',
                border: '1px solid rgba(0,191,255,0.3)',
                backdropFilter: 'blur(8px)',
                fontFamily: 'Space Grotesk',
              }}
              whileHover={{ scale: 1.05, background: 'rgba(0,191,255,0.12)', borderColor: 'rgba(0,191,255,0.6)' }}
              whileTap={{ scale: 0.96 }}
            >
              <Play className="w-4 h-4" />
              Explore AI Features
            </motion.button>
          </motion.div>

          {/* Trust line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="flex items-center gap-2 text-xs text-slate-600"
          >
            <Shield className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span style={{ fontFamily: 'Space Grotesk' }}>Private. Secure. On-Device Processing.</span>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <motion.div
              className="w-px h-10 bg-gradient-to-b from-[#00BFFF44] to-transparent"
              animate={{ scaleY: [1, 0.4, 1], opacity: [0.8, 0.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.section>

        {/* ===================== STATS BAR ===================== */}
        <section className="py-10 px-6 relative z-10">
          <div
            className="max-w-5xl mx-auto rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#00BFFF11]"
            style={{
              background: 'rgba(0,15,40,0.6)',
              border: '1px solid rgba(0,191,255,0.1)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="flex flex-col items-center py-8 px-6 gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <s.icon className="w-5 h-5 mb-1" style={{ color: s.color, filter: `drop-shadow(0 0 6px ${s.color})` }} />
                <p
                  className="text-3xl font-black"
                  style={{ color: s.color, fontFamily: 'Orbitron', textShadow: `0 0 20px ${s.color}88` }}
                >
                  {s.value}
                </p>
                <p className="text-xs text-slate-500 text-center" style={{ fontFamily: 'Space Grotesk' }}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===================== FEATURES ===================== */}
        <section id="features" className="py-24 px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs text-[#00BFFF] tracking-[0.3em] uppercase font-semibold mb-3" style={{ fontFamily: 'Space Grotesk' }}>
                ◆ Capabilities ◆
              </p>
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron' }}>
                Neural{' '}
                <span className="text-[#00BFFF] glow-text">Intelligence</span>
              </h2>
              <p className="text-slate-400 max-w-lg mx-auto" style={{ fontFamily: 'Space Grotesk' }}>
                Six powerful AI modules working in perfect harmony to understand your world.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl p-6 cursor-default overflow-hidden"
                  style={{
                    background: 'rgba(0,15,40,0.55)',
                    border: `1px solid ${f.color}22`,
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  {/* Hover glow bg */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                    style={{ background: `radial-gradient(circle at 30% 30%, ${f.color}10 0%, transparent 70%)` }}
                  />

                  {/* Tag */}
                  <span
                    className="inline-block text-[9px] font-bold tracking-[0.2em] px-2 py-0.5 rounded-full mb-4"
                    style={{
                      color: f.color,
                      background: `${f.color}15`,
                      border: `1px solid ${f.color}30`,
                      fontFamily: 'Space Grotesk',
                    }}
                  >
                    {f.tag}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: `${f.color}15`,
                      border: `1px solid ${f.color}30`,
                      boxShadow: `0 0 20px ${f.color}20`,
                    }}
                  >
                    <f.icon className="w-6 h-6" style={{ color: f.color, filter: `drop-shadow(0 0 6px ${f.color})` }} />
                  </div>

                  <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily: 'Space Grotesk' }}>{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed" style={{ fontFamily: 'Space Grotesk' }}>{f.desc}</p>

                  {/* Bottom glow line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${f.color}88, transparent)` }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== HOW IT WORKS ===================== */}
        <section className="py-24 px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              {/* Left text */}
              <motion.div
                className="flex-1 max-w-xl"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-xs text-[#00BFFF] tracking-[0.3em] uppercase font-semibold mb-4" style={{ fontFamily: 'Space Grotesk' }}>
                  ◆ How It Works ◆
                </p>
                <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight" style={{ fontFamily: 'Orbitron' }}>
                  Intelligent Vision.{' '}
                  <span className="text-[#00BFFF] glow-text">Human-Centered.</span>
                </h2>
                <p className="text-slate-400 mb-10 leading-relaxed" style={{ fontFamily: 'Space Grotesk' }}>
                  Three stages of neural intelligence — from raw camera input to meaningful, spoken understanding.
                </p>

                <div className="space-y-6">
                  {steps.map((step, i) => (
                    <motion.div
                      key={step.title}
                      className="flex items-start gap-5"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                    >
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center relative"
                        style={{
                          background: `${step.color}15`,
                          border: `1px solid ${step.color}35`,
                          boxShadow: `0 0 20px ${step.color}20`,
                        }}
                      >
                        <step.icon className="w-5 h-5" style={{ color: step.color }} />
                        <span
                          className="absolute -top-2 -right-2 text-[9px] font-black"
                          style={{ color: step.color, fontFamily: 'Orbitron' }}
                        >
                          {step.num}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk' }}>{step.title}</p>
                        <p className="text-sm text-slate-400" style={{ fontFamily: 'Space Grotesk' }}>{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  onClick={() => navigate('/dashboard')}
                  className="mt-10 flex items-center gap-2.5 px-7 py-3 rounded-xl font-semibold text-[#00BFFF] text-sm"
                  style={{
                    background: 'rgba(0,191,255,0.06)',
                    border: '1px solid rgba(0,191,255,0.25)',
                    fontFamily: 'Space Grotesk',
                  }}
                  whileHover={{ scale: 1.04, background: 'rgba(0,191,255,0.12)' }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Play className="w-4 h-4" />
                  See It In Action
                </motion.button>
              </motion.div>

              {/* Right — Live preview mock */}
              <motion.div
                className="flex-1 w-full max-w-lg"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div
                  className="rounded-2xl p-5 relative overflow-hidden"
                  style={{
                    background: 'rgba(0,15,40,0.7)',
                    border: '1px solid rgba(0,191,255,0.15)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 0 60px rgba(0,191,255,0.06)',
                  }}
                >
                  {/* Header bar */}
                  <div className="flex items-center gap-2 mb-4">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-green-400"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    <span className="text-xs font-mono text-[#00BFFF] tracking-widest">LIVE FEED · ACTIVE</span>
                    <div className="ml-auto flex items-center gap-1.5 text-xs text-green-400 font-mono">
                      <Activity className="w-3 h-3" />
                      55ms
                    </div>
                  </div>

                  {/* Scan viewport */}
                  <div
                    className="relative rounded-xl overflow-hidden aspect-video flex items-center justify-center mb-4"
                    style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(0,191,255,0.1)' }}
                  >
                    <img
                      src="/neural-bg.jpg"
                      alt="Neural BG"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{ opacity: 0.25 }}
                    />

                    <div className="relative z-10 text-center">
                      <AIEye size={120} />
                      <p className="text-[#00BFFF] text-xs mt-2 font-mono animate-pulse">Scanning environment...</p>
                    </div>

                    {/* Detection labels */}
                    {[
                      { label: 'Laptop', conf: '97%', top: '12%', left: '6%' },
                      { label: 'Person', conf: '99%', top: '28%', left: '58%' },
                      { label: 'Phone', conf: '91%', top: '55%', left: '20%' },
                      { label: 'Mouse', conf: '88%', top: '68%', left: '65%' },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        className="absolute text-[10px] font-mono px-2 py-0.5 rounded"
                        style={{
                          top: item.top,
                          left: item.left,
                          border: '1px solid #00BFFF',
                          background: 'rgba(0,191,255,0.15)',
                          color: '#00BFFF',
                        }}
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2.2, delay: i * 0.5, repeat: Infinity }}
                      >
                        {item.label} {item.conf}
                      </motion.div>
                    ))}

                    {/* Scan line */}
                    <motion.div
                      className="absolute left-0 right-0 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent, #00BFFF66, transparent)' }}
                      animate={{ top: ['5%', '95%', '5%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    />

                    {/* Corner HUD */}
                    {[['top-2 left-2', 'border-l border-t'], ['top-2 right-2', 'border-r border-t'], ['bottom-2 left-2', 'border-l border-b'], ['bottom-2 right-2', 'border-r border-b']].map(([pos, borders], i) => (
                      <div key={i} className={`absolute ${pos} w-4 h-4 border-[#00BFFF66] ${borders}`} />
                    ))}
                  </div>

                  {/* Voice bar */}
                  <div className="flex items-center gap-3">
                    <Mic className="w-4 h-4 text-[#00BFFF] flex-shrink-0" />
                    <span className="text-xs text-slate-400 font-mono whitespace-nowrap">AI Speaking:</span>
                    <div className="flex-1">
                      <Waveform active bars={28} color="#00BFFF" />
                    </div>
                    <span className="text-xs text-[#14B8A6] font-mono">Laptop detected</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===================== CTA SECTION ===================== */}
        <section className="py-24 px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl p-12 overflow-hidden"
              style={{
                background: 'rgba(0,15,40,0.7)',
                border: '1px solid rgba(0,191,255,0.18)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 80px rgba(0,191,255,0.07)',
              }}
            >
              {/* Bg glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at 50% 0%, rgba(0,191,255,0.08) 0%, transparent 70%)',
                }}
              />

              <motion.div
                className="float-anim inline-block mb-6"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <Eye className="w-14 h-14 text-[#00BFFF] mx-auto" style={{ filter: 'drop-shadow(0 0 16px #00BFFF)' }} />
              </motion.div>

              <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron' }}>
                See the World{' '}
                <span className="text-[#00BFFF] glow-text">Differently.</span>
              </h2>

              <p className="text-slate-400 mb-8 leading-relaxed" style={{ fontFamily: 'Space Grotesk' }}>
                Launch the live detection dashboard and experience the power of AI-driven vision intelligence.
                No installation. No setup. Just click and see.
              </p>

              <motion.button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-black text-lg"
                style={{
                  background: 'linear-gradient(135deg, #00BFFF 0%, #0090cc 100%)',
                  boxShadow: '0 0 40px #00BFFF55, 0 0 80px #00BFFF22',
                  fontFamily: 'Space Grotesk',
                }}
                whileHover={{ scale: 1.06, boxShadow: '0 0 60px #00BFFF99, 0 0 100px #00BFFF44' }}
                whileTap={{ scale: 0.96 }}
              >
                <Zap className="w-5 h-5" />
                Launch NeuroVision AI
              </motion.button>

              <p className="mt-4 text-xs text-slate-600" style={{ fontFamily: 'Space Grotesk' }}>
                On-device processing · No data stored · Always private
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 text-center relative z-10 border-t border-[#00BFFF09]">
          <p className="text-xs text-slate-700" style={{ fontFamily: 'Space Grotesk' }}>
            © 2026 NeuroVision AI · Powered by YOLOv8m · Built with ♥
          </p>
        </footer>
      </div>
    </div>
  )
}
