import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Zap, Play, Shield, Brain, Mic, Eye } from 'lucide-react'
import ParticleField from '../animations/particles'
import AIEye from '../components/AIEye'
import Navbar from '../components/Navbar'
import GlassCard from '../components/GlassCard'
import Waveform from '../animations/Waveform'

const features = [
  {
    icon: Eye,
    title: 'Real-Time Detection',
    desc: 'Detects everyday objects, people, vehicles and more in real time.',
    color: '#00BFFF',
  },
  {
    icon: Mic,
    title: 'Voice Feedback',
    desc: 'Context-aware voice assistance to understand your surroundings.',
    color: '#38BDF8',
  },
  {
    icon: Brain,
    title: 'Smart & Adaptive',
    desc: 'AI adapts to your environment and provides meaningful information.',
    color: '#14B8A6',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    desc: 'On-device processing ensures your data stays 100% private.',
    color: '#60A5FA',
  },
]

const stats = [
  { value: '50+', label: 'Object Categories', icon: Eye },
  { value: 'Real-Time', label: 'Lightning Fast Detection', icon: Zap },
  { value: '98%+', label: 'Detection Accuracy', icon: Brain },
  { value: 'Built for', label: 'Everyone', icon: Shield },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#050816] relative overflow-hidden">
      <ParticleField />
      <div className="neural-grid absolute inset-0 pointer-events-none z-[1]" />

      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 70% 40%, rgba(0,191,255,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        <Navbar />

        {/* Hero */}
        <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 min-h-[80vh]">
            {/* Left */}
            <motion.div
              className="flex-1 max-w-xl"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00BFFF33] bg-[#00BFFF11] text-[#00BFFF] text-xs font-medium mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-[#00BFFF]"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                AI VISION ASSISTANT
              </motion.div>

              <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-4">
                <span className="text-white">NeuroVision</span>{' '}
                <motion.span
                  className="text-[#00BFFF] glow-text"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  AI
                </motion.span>
              </h1>

              <h2 className="text-2xl font-semibold text-slate-300 mb-2">
                Real-Time Object Detection with{' '}
                <span className="text-[#38BDF8]">Context-Aware Voice Feedback</span>
              </h2>

              <p className="text-slate-400 mb-8 leading-relaxed">
                Empowering intelligent vision, understanding, and real-time object
                detection powered by state-of-the-art YOLOv8m AI.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <motion.button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 px-6 py-3 bg-[#00BFFF] text-black font-semibold rounded-xl hover:bg-[#38BDF8] transition-all"
                  whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00BFFF66' }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Zap className="w-4 h-4" />
                  Start Detection
                </motion.button>
                <motion.button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 px-6 py-3 glass rounded-xl border border-[#00BFFF33] text-[#00BFFF] font-medium hover:border-[#00BFFF66] transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Play className="w-4 h-4" />
                  Explore Features
                </motion.button>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Shield className="w-3.5 h-3.5 text-[#14B8A6]" />
                Private. Secure. Always with you.
              </div>
            </motion.div>

            {/* Right — AI Eye */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            >
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <AIEye size={320} />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <GlassCard glow className="h-full">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: f.color + '22', border: `1px solid ${f.color}44` }}
                  >
                    <f.icon className="w-5 h-5" style={{ color: f.color }} />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs text-[#00BFFF] font-medium tracking-widest mb-2 uppercase">
                ● How It Works ●
              </p>
              <h2 className="text-4xl font-black mb-2">
                Intelligent Vision.{' '}
                <span className="text-[#00BFFF] glow-text">Human-Centered.</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                NeuroVision AI uses advanced computer vision and deep learning to detect
                objects and provide real-time voice assistance.
              </p>

              {[
                {
                  icon: Eye,
                  title: 'Capture',
                  desc: 'The camera captures your surroundings in real time.',
                  color: '#00BFFF',
                },
                {
                  icon: Brain,
                  title: 'Detect',
                  desc: 'AI identifies objects, people, and important elements.',
                  color: '#38BDF8',
                },
                {
                  icon: Mic,
                  title: 'Understand & Speak',
                  desc: 'Context-aware AI generates voice feedback to guide you.',
                  color: '#14B8A6',
                },
              ].map((step, i) => (
                <motion.div
                  key={step.title}
                  className="flex items-start gap-4 mb-5"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: step.color + '22', border: `1px solid ${step.color}44` }}
                  >
                    <step.icon className="w-4 h-4" style={{ color: step.color }} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{step.title}</p>
                    <p className="text-sm text-slate-400">{step.desc}</p>
                  </div>
                </motion.div>
              ))}

              <motion.button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl border border-[#00BFFF33] text-[#00BFFF] text-sm font-medium hover:border-[#00BFFF66] mt-2"
                whileHover={{ scale: 1.04 }}
              >
                <Play className="w-4 h-4" />
                See It In Action
              </motion.button>
            </motion.div>

            {/* Live Preview Mock */}
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="relative overflow-hidden" glow>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-mono text-[#00BFFF]">LIVE PREVIEW</span>
                  <div className="ml-auto text-xs text-green-400 font-mono">● Listening...</div>
                </div>

                <div className="relative rounded-lg overflow-hidden bg-black/30 aspect-video flex items-center justify-center">
                  <img
                    src="/neural-bg.jpg"
                    alt="Neural background"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <AIEye size={100} />
                      <p className="text-[#00BFFF] text-sm mt-2 font-mono">
                        Scanning environment...
                      </p>
                    </div>
                  </div>

                  {['Laptop', 'Book', 'Mouse', 'Phone', 'Pen'].map((label, i) => (
                    <motion.div
                      key={label}
                      className="absolute px-2 py-1 rounded text-xs font-mono border"
                      style={{
                        top: `${15 + i * 16}%`,
                        left: `${5 + (i % 3) * 30}%`,
                        borderColor: '#00BFFF',
                        background: '#00BFFF22',
                        color: '#00BFFF',
                      }}
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
                    >
                      {label}
                    </motion.div>
                  ))}
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <Mic className="w-4 h-4 text-[#00BFFF]" />
                  <span className="text-xs text-slate-400 font-mono">AI is speaking...</span>
                  <div className="flex-1">
                    <Waveform active bars={24} />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-10 px-6 max-w-7xl mx-auto border-t border-[#00BFFF11]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="text-center">
                  <s.icon className="w-5 h-5 text-[#00BFFF] mx-auto mb-2" />
                  <p className="text-2xl font-black text-white glow-text">{s.value}</p>
                  <p className="text-xs text-slate-400">{s.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
