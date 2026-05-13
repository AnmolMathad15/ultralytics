import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { Eye, Zap, Moon } from 'lucide-react'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-[#00BFFF18]"
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Eye className="w-6 h-6 text-[#00BFFF]" />
          </motion.div>
          <span className="font-bold text-lg">
            <span className="text-white">NeuroVision</span>{' '}
            <span className="text-[#00BFFF] glow-text">AI</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
          {['Home', 'Features', 'How It Works', 'About'].map((item) => (
            <button
              key={item}
              className="hover:text-[#00BFFF] transition-colors"
              onClick={() => item === 'Home' && navigate('/')}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="p-1.5 text-slate-400 hover:text-[#00BFFF] transition-colors">
            <Moon className="w-4 h-4" />
          </button>
          <motion.button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[#00BFFF] text-black hover:bg-[#38BDF8] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-3.5 h-3.5" />
            Live Detection
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
