/**
 * Idle Behavior Scheduler
 *
 * Randomly triggers small animations and behaviors when the robot
 * is in the Idle state, keeping it alive and engaging.
 */
import { IdleBehavior } from '@/types/emotions'
import { IDLE_TIMING } from '@/utils/constants'
import { randomBetween, randomPick } from '@/utils/platform'

/** Weighted behavior pool — common behaviors appear more often */
const BEHAVIOR_POOL: IdleBehavior[] = [
  IdleBehavior.Blink,
  IdleBehavior.Blink,
  IdleBehavior.Blink,
  IdleBehavior.LookLeft,
  IdleBehavior.LookRight,
  IdleBehavior.LookUp,
  IdleBehavior.HeadTilt,
  IdleBehavior.AntennaPulse,
  IdleBehavior.SmallBounce,
  IdleBehavior.Wiggle,
  IdleBehavior.Yawn
]

export type IdleBehaviorCallback = (behavior: IdleBehavior) => void

/**
 * Creates an idle behavior scheduler that fires random behaviors
 * at random intervals. Returns start/stop control functions.
 */
export function createIdleScheduler(onBehavior: IdleBehaviorCallback): {
  start: () => void
  stop: () => void
  isRunning: () => boolean
} {
  let timerId: ReturnType<typeof setTimeout> | null = null
  let running = false

  function scheduleNext(): void {
    if (!running) return

    const delay = randomBetween(IDLE_TIMING.MIN_INTERVAL, IDLE_TIMING.MAX_INTERVAL)
    timerId = setTimeout(() => {
      if (!running) return

      const behavior = randomPick(BEHAVIOR_POOL)
      onBehavior(behavior)
      scheduleNext()
    }, delay)
  }

  return {
    start: (): void => {
      if (running) return
      running = true
      scheduleNext()
    },

    stop: (): void => {
      running = false
      if (timerId) {
        clearTimeout(timerId)
        timerId = null
      }
    },

    isRunning: (): boolean => running
  }
}
