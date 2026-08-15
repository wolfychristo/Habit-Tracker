/**
 * Animation Variants
 *
 * Framer Motion variant definitions for each robot part across all emotion states.
 * These drive the declarative animation system — the robot's current emotion
 * selects the appropriate variant, and motion handles transitions automatically.
 */
import type { Variants } from 'framer-motion'
import { EmotionState } from '@/types/emotions'

/**
 * Body animation variants — breathing, bouncing, scale changes.
 */
export const bodyVariants: Variants = {
  [EmotionState.Idle]: {
    scaleY: [1, 1.015, 1],
    scaleX: [1, 0.99, 1],
    transition: {
      duration: 3.5,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Happy]: {
    scaleY: [1, 1.03, 1],
    y: [0, -4, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Excited]: {
    scaleY: [1, 1.05, 1],
    y: [0, -8, 0],
    rotate: [0, -3, 0, 3, 0],
    transition: {
      duration: 0.4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Listening]: {
    scaleY: 1.01,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  },
  [EmotionState.Thinking]: {
    rotate: [0, 2, -2, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Talking]: {
    scaleY: [1, 1.02, 1],
    transition: {
      duration: 0.3,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Sleeping]: {
    scaleY: [1, 1.02, 1],
    y: [0, 2, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Curious]: {
    rotate: 8,
    transition: {
      duration: 0.4,
      type: 'spring',
      stiffness: 200
    }
  },
  [EmotionState.Sad]: {
    scaleY: 0.97,
    y: 3,
    transition: {
      duration: 0.8,
      ease: 'easeOut'
    }
  },
  [EmotionState.Angry]: {
    scaleX: [1, 1.02, 1],
    x: [0, -2, 2, 0],
    transition: {
      duration: 0.3,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  },
  [EmotionState.Celebrating]: {
    y: [0, -12, 0],
    rotate: [0, -5, 5, -5, 5, 0],
    scale: [1, 1.05, 1],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

/**
 * Eye animation variants — shape morphing, pupil size, openness.
 */
export const eyeVariants: Variants = {
  [EmotionState.Idle]: {
    scaleY: 1,
    scaleX: 1,
    transition: { duration: 0.3 }
  },
  [EmotionState.Happy]: {
    scaleY: 0.7,
    scaleX: 1.1,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  [EmotionState.Excited]: {
    scaleY: 1.15,
    scaleX: 1.15,
    transition: { duration: 0.2 }
  },
  [EmotionState.Listening]: {
    scaleY: 1.1,
    scaleX: 1.05,
    transition: { duration: 0.3 }
  },
  [EmotionState.Thinking]: {
    scaleY: 0.85,
    scaleX: 1,
    transition: { duration: 0.4 }
  },
  [EmotionState.Talking]: {
    scaleY: [1, 1.05, 1],
    transition: { duration: 0.5, repeat: Infinity }
  },
  [EmotionState.Sleeping]: {
    scaleY: 0.05,
    transition: { duration: 0.8, ease: 'easeOut' }
  },
  [EmotionState.Curious]: {
    scaleY: 1.2,
    scaleX: 1.1,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sad]: {
    scaleY: 0.8,
    scaleX: 0.9,
    y: 2,
    transition: { duration: 0.5 }
  },
  [EmotionState.Angry]: {
    scaleY: 0.7,
    scaleX: 1.1,
    transition: { duration: 0.2 }
  },
  [EmotionState.Celebrating]: {
    scaleY: [0.8, 1.1, 0.8],
    scaleX: [1.1, 1, 1.1],
    transition: { duration: 0.5, repeat: Infinity }
  }
}

/**
 * Pupil animation variants — size and movement.
 */
export const pupilVariants: Variants = {
  [EmotionState.Idle]: {
    scale: 1,
    transition: { duration: 0.3 }
  },
  [EmotionState.Happy]: {
    scale: 0.8,
    transition: { duration: 0.3 }
  },
  [EmotionState.Excited]: {
    scale: 1.3,
    transition: { duration: 0.2 }
  },
  [EmotionState.Listening]: {
    scale: 1.2,
    transition: { duration: 0.3 }
  },
  [EmotionState.Thinking]: {
    scale: 0.9,
    x: [0, 3, -3, 0],
    transition: { duration: 2, repeat: Infinity }
  },
  [EmotionState.Talking]: {
    scale: 1,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sleeping]: {
    scale: 0,
    transition: { duration: 0.5 }
  },
  [EmotionState.Curious]: {
    scale: 1.3,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sad]: {
    scale: 1.1,
    y: 2,
    transition: { duration: 0.5 }
  },
  [EmotionState.Angry]: {
    scale: 0.7,
    transition: { duration: 0.2 }
  },
  [EmotionState.Celebrating]: {
    scale: [1, 1.2, 1],
    transition: { duration: 0.4, repeat: Infinity }
  }
}

/**
 * Head tilt/rotation variants.
 */
export const headVariants: Variants = {
  [EmotionState.Idle]: {
    rotate: 0,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  },
  [EmotionState.Happy]: {
    rotate: [0, -3, 3, 0],
    transition: { duration: 1, repeat: Infinity }
  },
  [EmotionState.Excited]: {
    rotate: [0, -5, 5, 0],
    y: [0, -3, 0],
    transition: { duration: 0.5, repeat: Infinity }
  },
  [EmotionState.Listening]: {
    rotate: 5,
    transition: { duration: 0.4, type: 'spring' }
  },
  [EmotionState.Thinking]: {
    rotate: -8,
    y: -2,
    transition: { duration: 0.6, type: 'spring' }
  },
  [EmotionState.Talking]: {
    rotate: [0, 2, -2, 0],
    transition: { duration: 0.8, repeat: Infinity }
  },
  [EmotionState.Sleeping]: {
    rotate: 12,
    y: 5,
    transition: { duration: 1.5, ease: 'easeOut' }
  },
  [EmotionState.Curious]: {
    rotate: -12,
    transition: { duration: 0.4, type: 'spring', stiffness: 300 }
  },
  [EmotionState.Sad]: {
    rotate: 0,
    y: 8,
    transition: { duration: 0.8, ease: 'easeOut' }
  },
  [EmotionState.Angry]: {
    rotate: 0,
    y: -3,
    transition: { duration: 0.2 }
  },
  [EmotionState.Celebrating]: {
    rotate: [0, -8, 8, -8, 8, 0],
    y: [0, -5, 0],
    transition: { duration: 0.8, repeat: Infinity }
  }
}

/**
 * Antenna glow animation variants.
 */
export const antennaVariants: Variants = {
  [EmotionState.Idle]: {
    opacity: [0.4, 0.8, 0.4],
    scale: [1, 1.1, 1],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
  },
  [EmotionState.Happy]: {
    opacity: [0.6, 1, 0.6],
    scale: [1, 1.2, 1],
    transition: { duration: 0.8, repeat: Infinity }
  },
  [EmotionState.Excited]: {
    opacity: 1,
    scale: [1, 1.4, 1],
    transition: { duration: 0.3, repeat: Infinity }
  },
  [EmotionState.Listening]: {
    opacity: [0.5, 1, 0.5],
    scale: [1, 1.3, 1],
    transition: { duration: 1, repeat: Infinity }
  },
  [EmotionState.Thinking]: {
    opacity: [0.3, 0.7, 0.3],
    rotate: [0, 180, 360],
    transition: { duration: 2, repeat: Infinity, ease: 'linear' }
  },
  [EmotionState.Talking]: {
    opacity: [0.6, 1, 0.6],
    scale: [1, 1.15, 1],
    transition: { duration: 0.4, repeat: Infinity }
  },
  [EmotionState.Sleeping]: {
    opacity: 0.15,
    scale: 0.8,
    transition: { duration: 1 }
  },
  [EmotionState.Curious]: {
    opacity: 1,
    scale: 1.2,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sad]: {
    opacity: 0.25,
    scale: 0.9,
    transition: { duration: 0.8 }
  },
  [EmotionState.Angry]: {
    opacity: 1,
    scale: [1, 1.3, 1],
    transition: { duration: 0.2, repeat: Infinity }
  },
  [EmotionState.Celebrating]: {
    opacity: 1,
    scale: [1, 1.5, 1],
    transition: { duration: 0.3, repeat: Infinity }
  }
}

/**
 * Shadow animation variants — scales with body movement.
 */
export const shadowVariants: Variants = {
  [EmotionState.Idle]: {
    scaleX: [1, 0.98, 1],
    opacity: 0.3,
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
  },
  [EmotionState.Happy]: {
    scaleX: [0.9, 1.1, 0.9],
    opacity: [0.2, 0.35, 0.2],
    transition: { duration: 0.6, repeat: Infinity }
  },
  [EmotionState.Excited]: {
    scaleX: [0.8, 1.2, 0.8],
    opacity: [0.15, 0.35, 0.15],
    transition: { duration: 0.4, repeat: Infinity }
  },
  [EmotionState.Listening]: {
    scaleX: 1,
    opacity: 0.3,
    transition: { duration: 0.5 }
  },
  [EmotionState.Thinking]: {
    scaleX: 1,
    opacity: 0.25,
    transition: { duration: 0.5 }
  },
  [EmotionState.Talking]: {
    scaleX: [0.95, 1.05, 0.95],
    opacity: 0.3,
    transition: { duration: 0.3, repeat: Infinity }
  },
  [EmotionState.Sleeping]: {
    scaleX: 1.1,
    opacity: 0.35,
    transition: { duration: 1 }
  },
  [EmotionState.Curious]: {
    scaleX: 0.9,
    opacity: 0.25,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sad]: {
    scaleX: 1.05,
    opacity: 0.35,
    transition: { duration: 0.5 }
  },
  [EmotionState.Angry]: {
    scaleX: [1, 1.05, 1],
    opacity: 0.3,
    transition: { duration: 0.3, repeat: Infinity }
  },
  [EmotionState.Celebrating]: {
    scaleX: [0.7, 1.3, 0.7],
    opacity: [0.1, 0.3, 0.1],
    transition: { duration: 0.8, repeat: Infinity }
  }
}

/**
 * Arm animation variants.
 */
export const leftArmVariants: Variants = {
  [EmotionState.Idle]: {
    rotate: 0,
    transition: { duration: 0.5 }
  },
  [EmotionState.Happy]: {
    rotate: [0, -15, 0],
    transition: { duration: 0.8, repeat: Infinity }
  },
  [EmotionState.Excited]: {
    rotate: [0, -30, 0],
    transition: { duration: 0.4, repeat: Infinity }
  },
  [EmotionState.Listening]: {
    rotate: -5,
    transition: { duration: 0.4 }
  },
  [EmotionState.Thinking]: {
    rotate: -20,
    transition: { duration: 0.6 }
  },
  [EmotionState.Talking]: {
    rotate: [0, -10, 0],
    transition: { duration: 0.6, repeat: Infinity }
  },
  [EmotionState.Sleeping]: {
    rotate: 5,
    transition: { duration: 1 }
  },
  [EmotionState.Curious]: {
    rotate: -10,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sad]: {
    rotate: 5,
    transition: { duration: 0.8 }
  },
  [EmotionState.Angry]: {
    rotate: -15,
    transition: { duration: 0.2 }
  },
  [EmotionState.Celebrating]: {
    rotate: [0, -45, 0, -45, 0],
    transition: { duration: 0.8, repeat: Infinity }
  }
}

export const rightArmVariants: Variants = {
  [EmotionState.Idle]: {
    rotate: 0,
    transition: { duration: 0.5 }
  },
  [EmotionState.Happy]: {
    rotate: [0, 15, 0],
    transition: { duration: 0.8, repeat: Infinity }
  },
  [EmotionState.Excited]: {
    rotate: [0, 30, 0],
    transition: { duration: 0.4, repeat: Infinity }
  },
  [EmotionState.Listening]: {
    rotate: 5,
    transition: { duration: 0.4 }
  },
  [EmotionState.Thinking]: {
    rotate: 20,
    transition: { duration: 0.6 }
  },
  [EmotionState.Talking]: {
    rotate: [0, 10, 0],
    transition: { duration: 0.6, repeat: Infinity, delay: 0.15 }
  },
  [EmotionState.Sleeping]: {
    rotate: -5,
    transition: { duration: 1 }
  },
  [EmotionState.Curious]: {
    rotate: 10,
    transition: { duration: 0.3 }
  },
  [EmotionState.Sad]: {
    rotate: -5,
    transition: { duration: 0.8 }
  },
  [EmotionState.Angry]: {
    rotate: 15,
    transition: { duration: 0.2 }
  },
  [EmotionState.Celebrating]: {
    rotate: [0, 45, 0, 45, 0],
    transition: { duration: 0.8, repeat: Infinity, delay: 0.1 }
  }
}
