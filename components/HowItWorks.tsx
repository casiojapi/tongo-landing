'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Encrypt locally',
    code: 'encrypt()',
    description: 'on your device. keys stay local.',
  },
  {
    number: '02',
    title: 'Prove on-chain',
    code: 'prove()',
    description: 'starknet verifies zk-proof(). no middle nodes.',
  },
  {
    number: '03',
    title: 'Send privately',
    code: 'send()',
    description: 'sub-second proofs. ~0.000066 USD per send.',
  },
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.3, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
      whileHover={{ y: -6 }}
    >
      <div className="relative p-6 border border-soft-gray/10 hover:border-deep-orange transition-all duration-150 h-full bg-jet">
        <div className="absolute top-3 right-3 font-mono text-xs text-soft-gray/20">
          {step.number}
        </div>

        <div className="relative z-10">
          <div className="mb-4">
            <code className="text-deep-orange font-mono text-base">{step.code}</code>
          </div>

          <h3 className="text-xl font-display font-bold mb-3 text-white">{step.title}</h3>
          <p className="text-soft-gray font-mono text-sm leading-snug">{step.description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-ice-blue">
            [execution flow]
          </span>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
