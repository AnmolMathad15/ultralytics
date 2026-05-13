import { motion } from 'framer-motion'

interface Props {
  size?: number
}

export default function AIEye({ size = 320 }: Props) {
  const cx = size / 2
  const cy = size / 2

  const rings = [
    { r: size * 0.46, dash: '6 3', dur: 7, rev: false, op: 0.9, sw: 1.5 },
    { r: size * 0.39, dash: '3 6', dur: 11, rev: true, op: 0.7, sw: 1.2 },
    { r: size * 0.32, dash: '10 5', dur: 5.5, rev: false, op: 0.6, sw: 1 },
    { r: size * 0.25, dash: '5 10', dur: 9, rev: true, op: 0.5, sw: 1 },
    { r: size * 0.18, dash: '2 4', dur: 4, rev: false, op: 0.4, sw: 0.8 },
  ]

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Outer ambient glow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,191,255,0.12) 0%, rgba(0,100,200,0.06) 50%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Pulsing energy rings */}
      {[size * 0.5, size * 0.58, size * 0.66].map((r, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-[#00BFFF]"
          style={{ width: r * 2, height: r * 2, opacity: 0 }}
          animate={{ scale: [1, 1.15], opacity: [0.4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }}
        />
      ))}

      {/* SVG neural rings */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
      >
        <defs>
          <filter id="eyeglow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="eyeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00BFFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {rings.map((ring, i) => (
          <motion.circle
            key={i}
            cx={cx} cy={cy} r={ring.r}
            fill="none"
            stroke="#00BFFF"
            strokeWidth={ring.sw}
            strokeDasharray={ring.dash}
            strokeOpacity={ring.op}
            filter="url(#eyeglow)"
            animate={{ rotate: ring.rev ? -360 : 360 }}
            transition={{ duration: ring.dur, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}

        {/* Dot markers at ring intersections */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          const r = size * 0.46
          const x = cx + r * Math.cos(rad)
          const y = cy + r * Math.sin(rad)
          return (
            <motion.circle
              key={i}
              cx={x} cy={y} r={2}
              fill="#00BFFF"
              filter="url(#eyeglow)"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
            />
          )
        })}
      </svg>

      {/* Eye image */}
      <motion.div
        className="relative rounded-full overflow-hidden z-10"
        style={{
          width: size * 0.54,
          height: size * 0.54,
          boxShadow: '0 0 50px #00BFFF77, 0 0 100px #00BFFF33, 0 0 150px #00BFFF11',
          border: '2px solid rgba(0,191,255,0.4)',
        }}
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src="/ai-eye.jpg"
          alt="AI Eye"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 55% 38%, transparent 25%, rgba(2,11,24,0.7) 100%)',
          }}
        />
        {/* Scan line on eye */}
        <motion.div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent, #00BFFF88, transparent)' }}
          animate={{ top: ['10%', '90%', '10%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    </div>
  )
}
