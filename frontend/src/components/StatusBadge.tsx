import { motion } from 'framer-motion'

interface Props {
  online: boolean
  label?: string
}

export default function StatusBadge({ online, label }: Props) {
  return (
    <div className="flex items-center gap-2">
      <motion.div
        className={`w-2 h-2 rounded-full ${online ? 'bg-green-400' : 'bg-red-500'}`}
        animate={{ scale: online ? [1, 1.4, 1] : 1, opacity: online ? [1, 0.5, 1] : 1 }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      {label && (
        <span className={`text-xs font-mono ${online ? 'text-green-400' : 'text-red-400'}`}>
          {label}
        </span>
      )}
    </div>
  )
}
