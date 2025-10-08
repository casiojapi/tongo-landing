'use client'

import { useState, useEffect } from 'react'

const fonts = [
  { name: 'Short Stack', value: '"Short Stack", cursive' },
  { name: 'Patrick Hand', value: '"Patrick Hand", cursive' },
  { name: 'Schoolbell', value: '"Schoolbell", cursive' },
  { name: 'Playpen Sans', value: '"Playpen Sans", cursive' },
]

export default function FontSwitcher() {
  const [currentFont, setCurrentFont] = useState(0)

  const switchFont = () => {
    const nextFont = (currentFont + 1) % fonts.length
    setCurrentFont(nextFont)

    // Dispatch custom event to notify Matrix rain
    window.dispatchEvent(new CustomEvent('matrixFontChange', {
      detail: { font: fonts[nextFont].value }
    }))
  }

  useEffect(() => {
    document.documentElement.style.setProperty('--matrix-font', fonts[0].value)
  }, [])

  return (
    <button
      onClick={switchFont}
      className="fixed bottom-4 right-4 z-[200] px-4 py-3 text-xs font-mono border border-soft-gray/20 bg-jet/90 hover:border-deep-orange transition-colors"
      aria-label="Switch Matrix font"
    >
      [font: {fonts[currentFont].name}]
    </button>
  )
}
