import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface MaskTextProps {
  children: ReactNode
  className?: string
  delay?: number
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Editorial line-reveal: text slides up from behind an overflow mask. */
export function MaskText({ children, className = '', delay = 0 }: MaskTextProps) {
  const reduce = useReducedMotion()
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: reduce ? 0 : '115%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}
