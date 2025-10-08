'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteContent } from '../content/site-content'

export default function Simplicity() {
  const { simplicity } = siteContent
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 px-6 border-t border-soft-gray/10">
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 77, 0, 0.3) 2px, transparent 2px),
              linear-gradient(90deg, rgba(255, 77, 0, 0.3) 2px, transparent 2px)
            `,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.4 }}
        >
          <span className="font-mono text-sm uppercase tracking-[0.3em] text-ice-blue mb-8 block">
            {simplicity.label}
          </span>

          <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-8 text-white">
            {simplicity.headline}
          </h2>

          <p className="text-xl font-mono text-soft-gray mb-12">
            {simplicity.description}
          </p>

          <div className="inline-flex items-center gap-8 p-6 border border-deep-orange/20 bg-jet">
            {simplicity.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-deep-orange"></div>
                <span className="font-mono text-sm text-white">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
