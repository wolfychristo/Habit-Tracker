/**
 * Emotion Engine — State Machine
 *
 * Defines the configuration, allowed transitions, and behavioral properties
 * for each of the robot's 11 emotion states.
 */
import { EmotionState, EmotionConfig, EmotionConfigMap } from '@/types/emotions'

/**
 * Configuration for each emotion state — colors, timing, behavior flags.
 */
export const EMOTION_CONFIGS: EmotionConfigMap = {
  [EmotionState.Idle]: {
    label: 'Idle',
    color: '#6C5CE7',
    glowColor: '#74B9FF',
    speedMultiplier: 1.0,
    duration: 0,
    allowIdleBehaviors: true
  },
  [EmotionState.Happy]: {
    label: 'Happy',
    color: '#00CEC9',
    glowColor: '#55EFC4',
    speedMultiplier: 1.2,
    duration: 3000,
    allowIdleBehaviors: false
  },
  [EmotionState.Excited]: {
    label: 'Excited',
    color: '#FDCB6E',
    glowColor: '#FFEAA7',
    speedMultiplier: 1.5,
    duration: 4000,
    allowIdleBehaviors: false
  },
  [EmotionState.Listening]: {
    label: 'Listening',
    color: '#74B9FF',
    glowColor: '#A29BFE',
    speedMultiplier: 0.8,
    duration: 0,
    allowIdleBehaviors: false
  },
  [EmotionState.Thinking]: {
    label: 'Thinking',
    color: '#A29BFE',
    glowColor: '#DFE6E9',
    speedMultiplier: 0.6,
    duration: 0,
    allowIdleBehaviors: false
  },
  [EmotionState.Talking]: {
    label: 'Talking',
    color: '#00CEC9',
    glowColor: '#81ECEC',
    speedMultiplier: 1.1,
    duration: 0,
    allowIdleBehaviors: false
  },
  [EmotionState.Sleeping]: {
    label: 'Sleeping',
    color: '#636E72',
    glowColor: '#B2BEC3',
    speedMultiplier: 0.3,
    duration: 0,
    allowIdleBehaviors: false
  },
  [EmotionState.Curious]: {
    label: 'Curious',
    color: '#FDCB6E',
    glowColor: '#FFEAA7',
    speedMultiplier: 1.0,
    duration: 2000,
    allowIdleBehaviors: false
  },
  [EmotionState.Sad]: {
    label: 'Sad',
    color: '#636E72',
    glowColor: '#B2BEC3',
    speedMultiplier: 0.5,
    duration: 5000,
    allowIdleBehaviors: false
  },
  [EmotionState.Angry]: {
    label: 'Angry',
    color: '#FF6B6B',
    glowColor: '#FF7675',
    speedMultiplier: 1.3,
    duration: 4000,
    allowIdleBehaviors: false
  },
  [EmotionState.Celebrating]: {
    label: 'Celebrating',
    color: '#FDCB6E',
    glowColor: '#FFEAA7',
    speedMultiplier: 1.8,
    duration: 5000,
    allowIdleBehaviors: false
  }
}

/**
 * Allowed state transitions. Any state can transition to Idle,
 * and Idle can transition to any state. Other transitions are restricted.
 */
const ALLOWED_TRANSITIONS: Record<EmotionState, EmotionState[]> = {
  [EmotionState.Idle]: Object.values(EmotionState),
  [EmotionState.Happy]: [EmotionState.Idle, EmotionState.Excited, EmotionState.Celebrating],
  [EmotionState.Excited]: [EmotionState.Idle, EmotionState.Happy, EmotionState.Celebrating],
  [EmotionState.Listening]: [EmotionState.Idle, EmotionState.Thinking, EmotionState.Talking],
  [EmotionState.Thinking]: [EmotionState.Idle, EmotionState.Talking, EmotionState.Happy, EmotionState.Sad],
  [EmotionState.Talking]: [EmotionState.Idle, EmotionState.Happy, EmotionState.Thinking],
  [EmotionState.Sleeping]: [EmotionState.Idle, EmotionState.Curious],
  [EmotionState.Curious]: [EmotionState.Idle, EmotionState.Happy, EmotionState.Listening],
  [EmotionState.Sad]: [EmotionState.Idle, EmotionState.Happy],
  [EmotionState.Angry]: [EmotionState.Idle, EmotionState.Sad],
  [EmotionState.Celebrating]: [EmotionState.Idle, EmotionState.Happy]
}

/**
 * Check if a transition from one state to another is allowed.
 */
export function canTransition(from: EmotionState, to: EmotionState): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false
}

/**
 * Get the config for a given emotion state.
 */
export function getEmotionConfig(state: EmotionState): EmotionConfig {
  return EMOTION_CONFIGS[state]
}
