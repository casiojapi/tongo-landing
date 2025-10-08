'use client'

import { useEffect, useRef, useState } from 'react'
import { siteContent } from '../content/site-content'
import { matrixConfig } from '../content/matrix-config'

type MatrixRainProps = {
  fontOverride?: string
}

export default function MatrixRain({ fontOverride }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [currentFont, setCurrentFont] = useState<string>(matrixConfig.fontFamily)

  useEffect(() => {
    // Listen for font changes
    const handleFontChange = (e: CustomEvent) => {
      setCurrentFont(e.detail.font)
    }

    window.addEventListener('matrixFontChange' as any, handleFontChange)
    return () => window.removeEventListener('matrixFontChange' as any, handleFontChange)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = matrixConfig.chars
    const easterEggs = siteContent.matrixEasterEggs
    const fontSize = matrixConfig.fontSize
    const totalColumns = Math.floor(canvas.width / fontSize)
    const memeColors = matrixConfig.colors

    type FallingItem = {
      x: number
      y: number
      char: string
      color: string
      opacity: number
      driftX: number // horizontal drift speed
      speedMultiplier: number // individual speed variation
    }

    const fallingItems: FallingItem[] = []

    function spawnItem(x: number) {
      if (!canvas) return
      const normalizedPos = Math.abs((x / canvas.width) - 0.5) * 2
      const color = memeColors[Math.floor(Math.random() * memeColors.length)]
      const opacity = matrixConfig.opacity.baseCenter + (matrixConfig.opacity.baseEdges * normalizedPos)

      const driftX = (Math.random() - 0.5) * matrixConfig.horizontalDrift * 2
      const speedMultiplier = 1 + (Math.random() - 0.5) * matrixConfig.speedVariation * 2

      if (Math.random() < matrixConfig.wordChance) {
        const word = easterEggs[Math.floor(Math.random() * easterEggs.length)]
        for (let i = 0; i < word.length; i++) {
          // Each letter gets its own random color!
          const letterColor = memeColors[Math.floor(Math.random() * memeColors.length)]
          fallingItems.push({
            x,
            y: -fontSize * (word.length - i) * matrixConfig.wordLetterSpacing,
            char: word[i],
            color: letterColor,
            opacity: opacity * matrixConfig.wordOpacityMultiplier,
            driftX: 0, // Words don't drift (stay vertical)
            speedMultiplier: 1, // Words fall at normal speed
          })
        }
      } else {
        fallingItems.push({
          x,
          y: -fontSize,
          char: chars[Math.floor(Math.random() * chars.length)],
          color,
          opacity,
          driftX,
          speedMultiplier,
        })
      }
    }

    const numColumns = Math.floor(canvas.width / fontSize)
    const lastSpawnTime: number[] = Array.from({ length: numColumns }, () => Math.random() * -500)

    for (let i = 0; i < numColumns; i++) {
      const x = i * fontSize
      const normalizedPos = Math.abs((i / numColumns) - 0.5) * 2
      const activeProbability = matrixConfig.initialDensity.center + (matrixConfig.initialDensity.edges * normalizedPos)

      if (Math.random() < activeProbability) {
        spawnItem(x)
      }
    }

    let animationId: number
    let fontLoaded = false

    async function loadFont() {
      if (document.fonts) {
        try {
          await document.fonts.load(`${fontSize}px ${currentFont}`)
          fontLoaded = true
        } catch (e) {
          fontLoaded = true
        }
      } else {
        fontLoaded = true
      }
    }

    let frameCounter = 0

    function draw() {
      if (!ctx || !canvas || !fontLoaded) return

      frameCounter++

      ctx.fillStyle = 'rgba(13, 13, 13, 1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${matrixConfig.fontSize}px ${currentFont}`

      if (frameCounter % matrixConfig.spawnRate.checkInterval === 0) {
        for (let col = 0; col < numColumns; col++) {
          const normalizedPos = Math.abs((col / numColumns) - 0.5) * 2
          const spawnChance = matrixConfig.spawnRate.center + (matrixConfig.spawnRate.edges * normalizedPos)

          if (Math.random() < spawnChance && frameCounter - lastSpawnTime[col] > matrixConfig.spawnRate.minFramesBetweenSpawns) {
            spawnItem(col * fontSize)
            lastSpawnTime[col] = frameCounter
          }
        }
      }

      for (let i = fallingItems.length - 1; i >= 0; i--) {
        const item = fallingItems[i]

        // Randomly change character as it falls (only for single chars, not words)
        if (frameCounter % 10 === 0 && Math.random() > 0.7) {
          // Check if this is likely a standalone char (not part of a word)
          const nearbyItems = fallingItems.filter(other =>
            Math.abs(other.x - item.x) < 5 && Math.abs(other.y - item.y) < fontSize * 2
          )
          // If only 1 item nearby (itself), it's a standalone char
          if (nearbyItems.length <= 1) {
            item.char = chars[Math.floor(Math.random() * chars.length)]
          }
        }

        if (item.y > 0 && item.y < canvas.height + fontSize) {
          if (matrixConfig.shadow.enabled) {
            ctx.shadowColor = item.color
            ctx.shadowBlur = matrixConfig.shadow.blur
            ctx.shadowOffsetX = matrixConfig.shadow.offsetX
            ctx.shadowOffsetY = matrixConfig.shadow.offsetY
          }

          ctx.fillStyle = item.color
          ctx.globalAlpha = item.opacity
          ctx.fillText(item.char, item.x, item.y)

          if (matrixConfig.shadow.enabled) {
            ctx.shadowBlur = 0
          }
        }

        // Move down with individual speed variation
        item.y += matrixConfig.fallSpeed * item.speedMultiplier
        // Drift horizontally
        item.x += item.driftX

        if (item.y > canvas.height + fontSize) {
          fallingItems.splice(i, 1)
        }
      }

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(draw)
    }

    loadFont().then(() => {
      draw()
    })

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [currentFont])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  )
}
