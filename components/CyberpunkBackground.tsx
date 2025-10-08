'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function CyberpunkBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{
        zIndex: 5,
        background: 'transparent'
      }}
    >
      {/* Subtle animated grid */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(#ff4d00 1px, transparent 1px),
            linear-gradient(90deg, #ff4d00 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          opacity: 0.06,
        }}
        animate={{
          backgroundPosition: ['0px 0px', '100px 100px'],
          opacity: [0.04, 0.10, 0.04],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Few diagonal sweeps - more visible */}
      {[0, 3, 6].map((i) => (
        <motion.div
          key={`diagonal-${i}`}
          className="absolute h-px bg-gradient-to-r from-transparent via-deep-orange to-transparent"
          style={{
            width: '200%',
            top: `${i * 15}%`,
            left: '-100%',
            transform: 'rotate(-45deg)',
            opacity: 0.08,
          }}
          animate={{
            left: ['-100%', '100%'],
            opacity: [0.06, 0.12, 0.06],
          }}
          transition={{
            duration: 4 + i * 0.5,
            delay: i * 0.3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Minimal scanlines - very faint */}
      {[0, 20, 40, 60, 80].map((i) => (
        <motion.div
          key={`scan-${i}`}
          className="absolute w-px h-full bg-gradient-to-b from-transparent via-ice-blue to-transparent"
          style={{
            left: `${i}%`,
            opacity: 0.04,
          }}
          animate={{
            opacity: [0.02, 0.06, 0.02],
          }}
          transition={{
            duration: 3,
            delay: i * 0.05,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Corner brackets - very subtle pulse */}
      <motion.div
        className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-deep-orange/20"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-deep-orange/20"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 3, delay: 0.75, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-deep-orange/20"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 3, delay: 1.5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-deep-orange/20"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 3, delay: 2.25, repeat: Infinity }}
      />
    </div>
  )
}
