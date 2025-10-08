'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-8">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-ice-blue mb-8">
              [zk payments protocol]
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tight text-white mb-12 leading-[1.1]">
            Confidential payments.
            <br />
            Pure on-chain.
          </h1>

          <p className="text-lg md:text-xl text-soft-gray max-w-2xl mx-auto mb-4 leading-tight font-mono">
            No L2s. No oracles. No TEEs. Just proofs.
          </p>

          <p className="text-sm md:text-base text-soft-gray/70 max-w-2xl mx-auto mb-12 leading-snug">
            Private ERC-20 transfers directly on Starknet.
            <br />
            Zero-knowledge proofs verified on-chain.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="https://tongo.cash"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-transparent text-white font-mono text-sm uppercase tracking-wider border border-deep-orange hover:bg-deep-orange/10 transition-all duration-150"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Try demo
            </motion.a>

            <motion.a
              href="https://docs.tongo.cash"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-transparent text-soft-gray font-mono text-sm uppercase tracking-wider border border-soft-gray/20 hover:border-deep-orange hover:text-white transition-all duration-150"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Read docs
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
