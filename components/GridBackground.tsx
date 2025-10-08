'use client'

import { motion } from 'framer-motion'

export default function GridBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 77, 0, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 77, 0, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '8px 8px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '8px 8px'],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  )
}
