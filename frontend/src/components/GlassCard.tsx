import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface Props extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  className?: string
  glow?: boolean
  hover?: boolean
}

export default function GlassCard({ children, className = '', glow = false, hover = true, ...rest }: Props) {
  return (
    <motion.div
      className={`glass rounded-xl p-4 ${glow ? 'animate-border-glow' : ''} ${className}`}
      whileHover={hover ? { scale: 1.01, y: -2 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
