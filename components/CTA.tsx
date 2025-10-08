'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteContent } from '../content/site-content'

export default function CTA() {
  const { cta } = siteContent
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-12 text-white py-6">
            {cta.headline.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < cta.headline.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h2>

          <motion.a
            href={siteContent.urls.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-12 py-5 bg-transparent border border-deep-orange text-white font-mono text-sm uppercase tracking-wider transition-all duration-150 hover:bg-deep-orange/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{cta.buttonText}</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.a>

          <p className="mt-6 text-xs font-mono text-soft-gray">
            <a href={siteContent.urls.demo} target="_blank" rel="noopener noreferrer" className="hover:text-deep-orange transition-colors">
              {cta.link}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
