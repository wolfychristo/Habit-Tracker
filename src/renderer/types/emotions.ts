/** All possible emotion states for the robot companion */
export enum EmotionState {
  Idle = 'idle',
  Happy = 'happy',
  Excited = 'excited',
  Listening = 'listening',
  Thinking = 'thinking',
  Talking = 'talking',
  Sleeping = 'sleeping',
  Curious = 'curious',
  Sad = 'sad',
  Angry = 'angry',
  Celebrating = 'celebrating'
}

/** Configuration for a single emotion state's visual properties */
export interface EmotionConfig {
  /** Display name shown in UI */
  label: string
  /** Primary color associated with this emotion (hex) */
  color: string
  /** Antenna glow color */
  glowColor: string
  /** Animation speed multiplier (1 = normal) */
  speedMultiplier: number
  /** How long this emotion lasts before reverting to idle (ms). 0 = indefinite */
  duration: number
  /** Whether idle behavior scheduler should run in this state */
  allowIdleBehaviors: boolean
}

/** Map of all emotion configurations */
export type EmotionConfigMap = Record<EmotionState, EmotionConfig>

/** A transition event that can trigger emotion changes */
export interface EmotionTransition {
  from: EmotionState
  to: EmotionState
  /** Duration of the transition animation in ms */
  transitionDuration: number
}

/** Idle behavior types that can randomly trigger */
export enum IdleBehavior {
  LookLeft = 'look-left',
  LookRight = 'look-right',
  LookUp = 'look-up',
  Blink = 'blink',
  HeadTilt = 'head-tilt',
  AntennaPulse = 'antenna-pulse',
  SmallBounce = 'small-bounce',
  Yawn = 'yawn',
  Wiggle = 'wiggle'
}
