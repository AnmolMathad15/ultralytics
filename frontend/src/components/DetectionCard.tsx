import { motion } from 'framer-motion'
import { Detection } from '../utils/api'

const LABEL_ICONS: Record<string, string> = {
  person: '🧑',
  laptop: '💻',
  phone: '📱',
  mouse: '🖱️',
  keyboard: '⌨️',
  bottle: '🍶',
  cup: '☕',
  book: '📖',
  remote: '📡',
  chair: '🪑',
  scissors: '✂️',
  bag: '👜',
  'teddy bear': '🧸',
}

const CONFIDENCE_COLOR = (conf: number) => {
  if (conf >= 85) return '#14B8A6'
  if (conf >= 70) return '#38BDF8'
  if (conf >= 55) return '#60A5FA'
  return '#94A3B8'
}

interface Props {
  detection: Detection
  index: number
}

export default function DetectionCard({ detection, index }: Props) {
  const color = CONFIDENCE_COLOR(detection.confidence)
  const icon = LABEL_ICONS[detection.label] || '🔍'

  return (
    <motion.div
      key={detection.label}
      initial={{ opacity: 0, x: 30, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 30, scale: 0.9 }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 300 }}
      className="glass rounded-lg p-3 border border-[#00BFFF22] hover:border-[#00BFFF55] transition-colors"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-sm font-semibold capitalize text-slate-200">
            {detection.label}
          </span>
        </div>
        <span
          className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
          style={{ color, background: color + '22', border: `1px solid ${color}44` }}
        >
          {detection.confidence}%
        </span>
      </div>
      <div className="h-1 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: `${detection.confidence}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <div className="mt-1.5 text-[10px] font-mono text-slate-500">
        x:{detection.bbox.x} y:{detection.bbox.y} {detection.bbox.w}×{detection.bbox.h}px
      </div>
    </motion.div>
  )
}
