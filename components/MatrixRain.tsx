'use client'

import { useEffect, useRef } from 'react'

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    const fontSize = 28
    const totalColumns = Math.floor(canvas.width / fontSize)
    const drops: number[] = Array.from({ length: totalColumns }, () => Math.random() * -100)

    // Pre-determine which columns are active (don't change per frame)
    const activeColumns: boolean[] = Array.from({ length: totalColumns }, (_, i) => {
      const normalizedPos = Math.abs((i / totalColumns) - 0.5) * 2
      const activeProbability = 0.2 + (0.6 * normalizedPos) // More active at edges
      return Math.random() < activeProbability
    })

    // Store current character for each column (persist across frames)
    const currentChars: string[] = Array.from({ length: totalColumns }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    )
    let frameCount = 0

    let animationId: number

    function draw() {
      if (!ctx || !canvas) return

      frameCount++

      // Clear completely (no trail effect)
      ctx.fillStyle = 'rgba(13, 13, 13, 1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${fontSize}px "Comic Sans MS", cursive`
      ctx.fillStyle = '#b9d3d7'

      // Change characters every 20 frames (slower character changes)
      if (frameCount % 20 === 0) {
        for (let i = 0; i < currentChars.length; i++) {
          if (Math.random() > 0.8) { // Only change 20% of characters
            currentChars[i] = chars[Math.floor(Math.random() * chars.length)]
          }
        }
      }

      for (let i = 0; i < drops.length; i++) {
        // Only draw if this column is active (no random flickering)
        if (!activeColumns[i]) {
          drops[i] += 0.3
          continue
        }

        const text = currentChars[i] // Use persistent character
        const x = i * fontSize
        const y = drops[i] * fontSize

        // Calculate distance from center (0 = center, 1 = edges)
        const normalizedPos = Math.abs((i / drops.length) - 0.5) * 2

        // Opacity: higher at edges (0.20), lower in center (0.06)
        const opacity = 0.06 + (0.14 * normalizedPos)
        ctx.globalAlpha = opacity
        ctx.fillText(text, x, y)

        drops[i] += 0.3 // Slower fall speed

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
          currentChars[i] = chars[Math.floor(Math.random() * chars.length)] // New char when resetting
        }
      }

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(draw)
    }

    draw()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  )
}
