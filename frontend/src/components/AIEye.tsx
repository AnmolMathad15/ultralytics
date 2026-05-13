import { motion } from 'framer-motion'
import NeuralSpinner from '../animations/NeuralSpinner'

interface Props {
  size?: number
}

export default function AIEye({ size = 280 }: Props) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <NeuralSpinner size={size} className="absolute inset-0" />
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 2 }}
      >
        <motion.div
          className="relative rounded-full overflow-hidden"
          style={{
            width: size * 0.52,
            height: size * 0.52,
            boxShadow: '0 0 40px #00BFFF66, 0 0 80px #00BFFF33',
          }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="/ai-eye.jpg"
            alt="AI Eye"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 60% 35%, transparent 20%, #050816aa 100%)',
            }}
          />
        </motion.div>
      </div>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#00BFFF]"
          style={{
            top: '50%',
            left: '50%',
            transform: `rotate(${angle}deg) translateX(${size * 0.46}px)`,
            transformOrigin: '0 0',
          }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.33 }}
        />
      ))}
    </div>
  )
}
