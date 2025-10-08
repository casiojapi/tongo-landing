'use client'

import { motion } from 'framer-motion'

export default function FixedButtons() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Top-left: Back to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed top-6 left-6 z-[200] w-12 h-12 border-2 border-deep-orange bg-jet hover:bg-deep-orange/20 transition-all duration-150 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Back to top"
      >
        <span className="font-display font-bold text-2xl text-deep-orange">T</span>
      </motion.button>

      {/* Top-right: Twitter/X button */}
      <motion.a
        href="https://twitter.com/tongoxyz"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed top-6 right-6 z-[200] w-12 h-12 border-2 border-soft-gray/30 bg-jet hover:border-deep-orange transition-all duration-150 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Follow on X/Twitter"
      >
        <svg className="w-5 h-5 text-soft-gray" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </motion.a>
    </>
  )
}
