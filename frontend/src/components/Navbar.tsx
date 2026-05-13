import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, Zap, Menu, X } from 'lucide-react'

const NAV_ITEMS = ['Home', 'Features', 'AI Modules', 'Accessibility', 'About']

export default function Navbar() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(2, 11, 24, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0,191,255,0.1)',
          boxShadow: '0 4px 30px rgba(0,0,0,0.4)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 group"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="relative"
            >
              <Eye className="w-6 h-6 text-[#00BFFF]" style={{ filter: 'drop-shadow(0 0 8px #00BFFF)' }} />
            </motion.div>
            <span className="font-orbitron font-bold text-base tracking-wider">
              <span className="text-white">NEURO</span>
              <span className="text-[#00BFFF] glow-text-sm">VISION</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                className="px-4 py-2 text-sm text-slate-400 hover:text-[#00BFFF] transition-all duration-200 rounded-lg hover:bg-[#00BFFF08] tracking-wide"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => navigate('/dashboard')}
              className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-black"
              style={{
                background: 'linear-gradient(135deg, #00BFFF, #38BDF8)',
                boxShadow: '0 0 20px #00BFFF55, 0 0 40px #00BFFF22',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
              whileHover={{ scale: 1.06, boxShadow: '0 0 30px #00BFFF88, 0 0 60px #00BFFF33' }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-black"
              />
              <Zap className="w-3.5 h-3.5" />
              Live Detection
            </motion.button>

            <button
              className="md:hidden p-2 text-slate-400 hover:text-[#00BFFF] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-[#00BFFF18] py-4 px-6 flex flex-col gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                className="py-2 text-sm text-slate-300 hover:text-[#00BFFF] text-left transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => { navigate('/dashboard'); setMobileOpen(false) }}
              className="mt-2 py-2.5 rounded-xl text-sm font-semibold text-black"
              style={{ background: 'linear-gradient(135deg, #00BFFF, #38BDF8)' }}
            >
              Live Detection
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
