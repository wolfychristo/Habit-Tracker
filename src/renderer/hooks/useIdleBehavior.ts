/**
 * useIdleBehavior Hook
 *
 * Manages the idle behavior scheduler and translates random behaviors
 * into temporary animation states on the robot.
 */
import { useEffect, useRef, useCallback, useState } from 'react'
import { EmotionState, IdleBehavior } from '@/types/emotions'
import { useEmotionStore } from '@/store/emotionStore'
import { createIdleScheduler, IdleBehaviorCallback } from '@/engine/scheduler'
import { IDLE_TIMING } from '@/utils/constants'

interface IdleBehaviorState {
  /** The currently active idle behavior, or null */
  activeBehavior: IdleBehavior | null
  /** Extra CSS class or animation key for the active behavior */
  behaviorKey: string
}

/**
 * Hook that runs idle behaviors when the robot is in the Idle state.
 */
export function useIdleBehavior(): IdleBehaviorState {
  const [activeBehavior, setActiveBehavior] = useState<IdleBehavior | null>(null)
  const [behaviorKey, setBehaviorKey] = useState('')
  const currentEmotion = useEmotionStore((s) => s.current)
  const schedulerRef = useRef<ReturnType<typeof createIdleScheduler> | null>(null)
  const behaviorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleBehavior: IdleBehaviorCallback = useCallback((behavior: IdleBehavior) => {
    setActiveBehavior(behavior)
    setBehaviorKey(`${behavior}-${Date.now()}`)

    // Clear behavior after its duration
    if (behaviorTimerRef.current) {
      clearTimeout(behaviorTimerRef.current)
    }

    behaviorTimerRef.current = setTimeout(() => {
      setActiveBehavior(null)
      setBehaviorKey('')
    }, IDLE_TIMING.BEHAVIOR_DURATION)
  }, [])

  useEffect(() => {
    // Only run idle behaviors when in Idle state
    if (currentEmotion !== EmotionState.Idle) {
      schedulerRef.current?.stop()
      setActiveBehavior(null)
      return
    }

    // Create and start the scheduler
    if (!schedulerRef.current) {
      schedulerRef.current = createIdleScheduler(handleBehavior)
    }

    schedulerRef.current.start()

    return (): void => {
      schedulerRef.current?.stop()
      if (behaviorTimerRef.current) {
        clearTimeout(behaviorTimerRef.current)
      }
    }
  }, [currentEmotion, handleBehavior])

  return { activeBehavior, behaviorKey }
}
