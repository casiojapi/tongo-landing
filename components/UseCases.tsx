'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteContent } from '../content/site-content'

function UseCaseCard({ useCase, index }: { useCase: typeof siteContent.useCases.cases[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group"
      whileHover={{ y: -6 }}
    >
      <div className="p-6 border border-soft-gray/10 hover:border-deep-orange transition-all duration-150 h-full bg-jet">
        <h3 className="text-lg font-display font-bold mb-2 text-white">{useCase.title}</h3>
        <p className="text-soft-gray font-mono text-sm leading-snug">{useCase.description}</p>
      </div>
    </motion.div>
  )
}

export default function UseCases() {
  const { useCases } = siteContent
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
          <span className="font-mono text-sm uppercase tracking-[0.3em] text-ice-blue block">
            {useCases.label}
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {useCases.cases.map((useCase, index) => (
            <UseCaseCard key={index} useCase={useCase} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
