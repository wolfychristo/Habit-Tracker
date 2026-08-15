/**
 * Emotion Store
 *
 * Zustand store managing the robot's current emotional state.
 * Handles state transitions with validation and auto-revert to idle.
 */
import { create } from 'zustand'
import { EmotionState } from '@/types/emotions'
import { EMOTION_DURATION } from '@/utils/constants'

interface EmotionStore {
  /** Current emotion state */
  current: EmotionState
  /** Previous emotion state (for transition animations) */
  previous: EmotionState
  /** Timestamp when current emotion was set */
  changedAt: number
  /** Whether a transition animation is in progress */
  isTransitioning: boolean
  /** Timer ID for auto-revert */
  revertTimerId: ReturnType<typeof setTimeout> | null

  /** Transition to a new emotion state */
  transitionTo: (emotion: EmotionState) => void
  /** Reset to idle */
  reset: () => void
  /** Set transitioning state */
  setTransitioning: (value: boolean) => void
}

export const useEmotionStore = create<EmotionStore>((set, get) => ({
  current: EmotionState.Idle,
  previous: EmotionState.Idle,
  changedAt: Date.now(),
  isTransitioning: false,
  revertTimerId: null,

  transitionTo: (emotion: EmotionState): void => {
    const { current, revertTimerId } = get()

    // Don't transition to the same state
    if (current === emotion) return

    // Clear any existing auto-revert timer
    if (revertTimerId) {
      clearTimeout(revertTimerId)
    }

    // Set new state
    set({
      previous: current,
      current: emotion,
      changedAt: Date.now(),
      isTransitioning: true,
      revertTimerId: null
    })

    // Clear transitioning flag after a short delay
    setTimeout(() => {
      set({ isTransitioning: false })
    }, 300)

    // Set up auto-revert to idle if this emotion has a duration
    const duration = EMOTION_DURATION[emotion]
    if (duration && duration > 0) {
      const timerId = setTimeout(() => {
        const { current: currentState } = get()
        // Only revert if we're still in the same emotion
        if (currentState === emotion) {
          get().transitionTo(EmotionState.Idle)
        }
      }, duration)

      set({ revertTimerId: timerId })
    }
  },

  reset: (): void => {
    const { revertTimerId } = get()
    if (revertTimerId) {
      clearTimeout(revertTimerId)
    }

    set({
      current: EmotionState.Idle,
      previous: EmotionState.Idle,
      changedAt: Date.now(),
      isTransitioning: false,
      revertTimerId: null
    })
  },

  setTransitioning: (value: boolean): void => {
    set({ isTransitioning: value })
  }
}))
