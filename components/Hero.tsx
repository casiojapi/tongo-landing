'use client'

import { motion } from 'framer-motion'
import { siteContent } from '../content/site-content'

export default function Hero() {
  const { hero } = siteContent

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto text-center z-10 -mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-8">
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-ice-blue mb-8 block">
              {hero.label}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tight text-white mb-12 leading-[1.1] py-6">
            {hero.headline.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < hero.headline.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h1>

          <p className="text-lg md:text-xl text-soft-gray max-w-2xl mx-auto mb-4 leading-tight font-mono">
            {hero.tagline}
          </p>

          <p className="text-sm md:text-base text-soft-gray/70 max-w-2xl mx-auto mb-12 leading-snug">
            {hero.description.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < hero.description.split('\n').length - 1 && <br />}
              </span>
            ))}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href={siteContent.urls.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-transparent text-white font-mono text-sm uppercase tracking-wider border border-deep-orange hover:bg-deep-orange/10 transition-all duration-150"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {hero.buttons.demo}
            </motion.a>

            <motion.a
              href={siteContent.urls.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-transparent text-soft-gray font-mono text-sm uppercase tracking-wider border border-soft-gray/20 hover:border-deep-orange hover:text-white transition-all duration-150"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {hero.buttons.docs}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
