/** User-configurable settings for the application */
export interface WolfySettings {
  /** Whether voice recognition is enabled */
  voiceEnabled: boolean
  /** Whether the app starts on system boot */
  startOnBoot: boolean
  /** Animation speed multiplier (0.5 to 2.0) */
  animationSpeed: number
  /** Visual theme */
  theme: 'dark' | 'light' | 'auto'
  /** Robot display size */
  robotSize: 'small' | 'medium' | 'large'
  /** Whether the window stays above all others */
  alwaysOnTop: boolean
  /** Microphone permission status */
  micPermission: 'granted' | 'denied' | 'prompt'
  /** Whether click-through is enabled when idle */
  clickThroughWhenIdle: boolean
  /** Robot window opacity (0.0 to 1.0) */
  opacity: number
}

/** Default settings values */
export const DEFAULT_SETTINGS: WolfySettings = {
  voiceEnabled: false,
  startOnBoot: false,
  animationSpeed: 1.0,
  theme: 'dark',
  robotSize: 'medium',
  alwaysOnTop: true,
  micPermission: 'prompt',
  clickThroughWhenIdle: false,
  opacity: 1.0
}

/** Maps robot size to pixel dimensions */
export const ROBOT_SIZE_MAP: Record<WolfySettings['robotSize'], { width: number; height: number }> = {
  small: { width: 200, height: 260 },
  medium: { width: 300, height: 400 },
  large: { width: 400, height: 520 }
}
