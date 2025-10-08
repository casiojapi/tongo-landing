export const matrixConfig = {
  // Character set for random chars
  chars: 'abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()[]{}|\\/<>?~`アオカクケサスソチツトニハホマメヤヨリレワ☺☻♥♦♣♠•◘○◙♂♀♪♫☼►◄↕‼¶§▬↨↑↓→←∟↔▲▼',

  // Visual settings
  fontSize: 39,
  fontFamily: '"Short Stack", cursive',

  // Speed settings
  fallSpeed: 7, // pixels per frame (higher = faster)
  speedVariation: 0.3, // random speed multiplier range (0.3 = 70%-130% of base speed)
  horizontalDrift: 0.5, // max horizontal drift in pixels per frame

  // Density settings
  initialDensity: {
    center: 0.05, // 5% chance at center
    edges: 0.15, // 15% chance at edges (adds to center)
  },

  spawnRate: {
    checkInterval: 8, // check every N frames
    center: 0.05, // 5% chance to spawn at center
    edges: 0.10, // 10% additional chance at edges
    minFramesBetweenSpawns: 150, // prevent collisions
  },

  // Easter egg settings
  wordChance: 0.02, // 2% chance for words (0.02 = 2%, 0.05 = 5%, etc.)
  wordOpacityMultiplier: 1.1, // words are this much brighter than chars
  wordLetterSpacing: 1.5, // vertical spacing multiplier between word letters (1.0 = touching, 1.5 = spaced out)

  // Opacity gradient (center to edges)
  opacity: {
    baseCenter: 0.06, // opacity at center
    baseEdges: 0.10, // additional opacity at edges
  },

  // Visual effects
  shadow: {
    enabled: true,
    blur: 10,
    offsetX: 1,
    offsetY: 1,
  },

  // Colors (rainbow rotation)
  colors: [
    '#FF1493', // Hot Pink
    '#FFD7AA', // Gold
    '#00FFFF', // Cyan
    '#FF00FF', // Magenta
    '#00FF00', // Lime
    '#FF6347', // Tomato
    '#7FFF00', // Chartreuse
    '#FF69B4', // Light Pink
  ],
}
