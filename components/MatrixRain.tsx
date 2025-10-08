'use client'

import { useEffect, useRef } from 'react'
import { siteContent } from '../content/site-content'
import { matrixConfig } from '../content/matrix-config'

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = 'abcdefghijklmnopqrstuvwxyz'
    const easterEggs = siteContent.matrixEasterEggs
    const fontSize = matrixConfig.fontSize
    const memeColors = matrixConfig.colors

    // Array of individual falling items (chars OR word letters)
    type FallingItem = {
      x: number
      y: number
      char: string
      color: string
      opacity: number
    }

    const fallingItems: FallingItem[] = []

    // Spawn a new item (char or word)
    function spawnItem(x: number) {
      if (!canvas) return
      const normalizedPos = Math.abs((x / canvas.width) - 0.5) * 2
      const color = memeColors[Math.floor(Math.random() * memeColors.length)]
      const opacity = matrixConfig.opacity.baseCenter + (matrixConfig.opacity.baseEdges * normalizedPos)

      // Word chance from config
      if (Math.random() < matrixConfig.wordChance) {
        const word = easterEggs[Math.floor(Math.random() * easterEggs.length)]
        // Add each letter of the word with spacing from config
        for (let i = 0; i < word.length; i++) {
          fallingItems.push({
            x,
            y: -fontSize * (word.length - i) * matrixConfig.wordLetterSpacing,
            char: word[i],
            color,
            opacity: opacity * matrixConfig.wordOpacityMultiplier,
          })
        }
      } else {
        // Single character
        fallingItems.push({
          x,
          y: -fontSize,
          char: chars[Math.floor(Math.random() * chars.length)],
          color,
          opacity,
        })
      }
    }

    // Track when each column last spawned (prevent collisions)
    const numColumns = Math.floor(canvas.width / fontSize)
    const lastSpawnTime: number[] = Array.from({ length: numColumns }, () => Math.random() * -500)

    // Initialize with density from config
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
          await document.fonts.load(`${fontSize}px "Comic Neue"`)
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

      ctx.font = `${matrixConfig.fontSize}px ${matrixConfig.fontFamily}`

      // Continuous spawning from config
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

      // Draw and update all items
      for (let i = fallingItems.length - 1; i >= 0; i--) {
        const item = fallingItems[i]

        if (item.y > 0 && item.y < canvas.height + fontSize) {
          // Shadow from config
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

        // Move down at configured speed
        item.y += matrixConfig.fallSpeed

        // Remove if off screen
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
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  )
}
