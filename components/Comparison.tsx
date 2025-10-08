'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Comparison() {
  const rows = [
    { label: 'Architecture', tongo: 'Pure on-chain', other: 'External coprocessors' },
    { label: 'Trust', tongo: 'No servers', other: 'Coprocessor fleet' },
    { label: 'Cost', tongo: 'Near-zero, predictable', other: 'Heavy, variable' },
    { label: 'Audit', tongo: 'Optional auditor keys', other: 'Vendor-dependent' },
    { label: 'UX', tongo: 'ERC-20 native', other: 'Special stacks / bridges' },
  ]

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-ice-blue mb-8 block">
            [comparison matrix]
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight text-white">
            Others rely on external compute.
            <br />
            Tongo runs purely on-chain.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="border border-soft-gray/10 overflow-hidden"
        >
          <div className="grid grid-cols-3 border-b border-soft-gray/10 bg-jet">
            <div className="p-4 font-mono text-[10px] uppercase tracking-wider text-soft-gray/50"></div>
            <div className="p-4 font-mono text-[10px] uppercase tracking-wider text-deep-orange border-l border-soft-gray/10">
              Tongo
            </div>
            <div className="p-4 font-mono text-[10px] uppercase tracking-wider text-soft-gray/50 border-l border-soft-gray/10">
              FHE/TEE
            </div>
          </div>

          {rows.map((row, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.2, delay: 0.2 + idx * 0.05 }}
              className="grid grid-cols-3 border-b border-soft-gray/10 last:border-b-0 hover:bg-deep-orange/5 transition-colors duration-150"
            >
              <div className="p-4 font-mono text-sm text-soft-gray">{row.label}</div>
              <div className="p-4 font-mono text-sm text-white border-l border-soft-gray/10">
                {row.tongo}
              </div>
              <div className="p-4 font-mono text-sm text-soft-gray/70 border-l border-soft-gray/10">
                {row.other}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
