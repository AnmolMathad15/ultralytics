import { motion } from 'framer-motion'

interface Props {
  size?: number
  className?: string
}

export default function NeuralSpinner({ size = 200, className = '' }: Props) {
  const rings = [
    { r: size * 0.45, dash: '8 4', duration: 8, reverse: false, opacity: 0.9 },
    { r: size * 0.36, dash: '4 8', duration: 12, reverse: true, opacity: 0.7 },
    { r: size * 0.28, dash: '12 6', duration: 6, reverse: false, opacity: 0.5 },
    { r: size * 0.20, dash: '6 12', duration: 10, reverse: true, opacity: 0.4 },
  ]

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {rings.map((ring, i) => (
          <motion.circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={ring.r}
            fill="none"
            stroke="#00BFFF"
            strokeWidth="1.5"
            strokeDasharray={ring.dash}
            strokeOpacity={ring.opacity}
            filter="url(#glow)"
            animate={{ rotate: ring.reverse ? -360 : 360 }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '50%', originY: '50%', transformOrigin: `${size / 2}px ${size / 2}px` }}
          />
        ))}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={size * 0.08}
          fill="#00BFFF"
          fillOpacity={0.15}
          stroke="#00BFFF"
          strokeWidth="1"
          filter="url(#glow)"
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
        />
      </svg>
    </div>
  )
}
