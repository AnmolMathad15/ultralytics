import { motion } from 'framer-motion'

interface Props {
  active?: boolean
  bars?: number
  color?: string
}

export default function Waveform({ active = false, bars = 32, color = '#00BFFF' }: Props) {
  return (
    <div className="flex items-center gap-[2px] h-10">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="rounded-full flex-shrink-0"
          style={{
            width: 3,
            height: 40,
            background: `linear-gradient(to top, ${color}44, ${color})`,
            originY: 1,
          }}
          animate={
            active
              ? {
                  scaleY: [0.2, Math.random() * 0.8 + 0.4, 0.2],
                  opacity: [0.5, 1, 0.5],
                }
              : { scaleY: 0.15, opacity: 0.3 }
          }
          transition={
            active
              ? {
                  duration: 0.4 + Math.random() * 0.6,
                  repeat: Infinity,
                  delay: (i / bars) * 0.5,
                  ease: 'easeInOut',
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  )
}
