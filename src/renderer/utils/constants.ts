/** Application-wide constants */
export const APP_NAME = 'Wolfy'

/** Default window dimensions */
export const DEFAULT_WINDOW = {
  WIDTH: 300,
  HEIGHT: 400,
  MIN_WIDTH: 150,
  MIN_HEIGHT: 200
} as const

/** Robot SVG viewBox dimensions (design space) */
export const ROBOT_VIEWBOX = {
  WIDTH: 300,
  HEIGHT: 400
} as const

/** Idle behavior timing (ms) */
export const IDLE_TIMING = {
  MIN_INTERVAL: 3000,
  MAX_INTERVAL: 8000,
  BEHAVIOR_DURATION: 1500
} as const

/** Chat bubble timing (ms) */
export const CHAT_TIMING = {
  DEFAULT_DURATION: 3000,
  TYPEWRITER_SPEED: 40,
  FADE_DURATION: 300
} as const

/** Voice recognition constants */
export const VOICE = {
  WAKE_WORD: 'hey wolfy',
  LISTENING_TIMEOUT: 5000,
  THINKING_DELAY: 1500
} as const

/** Emotion auto-revert timing (ms) — how long before returning to idle */
export const EMOTION_DURATION: Record<string, number> = {
  happy: 3000,
  excited: 4000,
  listening: 0, // Manual control
  thinking: 0, // Manual control
  talking: 0, // Manual control
  sleeping: 0, // Manual control
  curious: 2000,
  sad: 5000,
  angry: 4000,
  celebrating: 5000
} as const
