/**
 * RobotHead — Head container with tilt and rotation
 *
 * Wraps the eyes and antenna, providing head-level animations
 * like tilting, nodding, and looking around.
 */
import { motion } from 'framer-motion'
import { EmotionState, IdleBehavior } from '@/types/emotions'
import { headVariants } from '@/engine/animations'
import { RobotEyes } from './RobotEyes'
import { RobotAntenna } from './RobotAntenna'

interface RobotHeadProps {
  emotion: EmotionState
  mouseOffset: { x: number; y: number }
  activeBehavior: IdleBehavior | null
}

/**
 * Get additional head animation for idle behaviors.
 */
function getIdleBehaviorAnimation(behavior: IdleBehavior | null): Record<string, unknown> {
  switch (behavior) {
    case IdleBehavior.LookLeft:
      return { rotate: -8, transition: { duration: 0.5, type: 'spring' } }
    case IdleBehavior.LookRight:
      return { rotate: 8, transition: { duration: 0.5, type: 'spring' } }
    case IdleBehavior.LookUp:
      return { y: -5, transition: { duration: 0.4, type: 'spring' } }
    case IdleBehavior.HeadTilt:
      return { rotate: 12, transition: { duration: 0.5, type: 'spring' } }
    default:
      return {}
  }
}

export function RobotHead({ emotion, mouseOffset, activeBehavior }: RobotHeadProps): React.JSX.Element {
  // Determine the animation to apply
  const idleOverride = activeBehavior ? getIdleBehaviorAnimation(activeBehavior) : null
  const shouldUseIdleOverride = emotion === EmotionState.Idle && idleOverride && Object.keys(idleOverride).length > 0

  return (
    <motion.g
      variants={headVariants}
      animate={shouldUseIdleOverride ? idleOverride : emotion}
      style={{ originX: '150px', originY: '130px' }}
    >
      {/* Head dome — rounded rectangle top */}
      <motion.rect
        x={95}
        y={80}
        width={110}
        height={95}
        rx={40}
        ry={40}
        fill="url(#head-gradient)"
        stroke="#B8B8C8"
        strokeWidth={1.5}
      />

      {/* Face plate — slightly inset lighter area */}
      <rect
        x={102}
        y={95}
        width={96}
        height={70}
        rx={30}
        ry={30}
        fill="url(#faceplate-gradient)"
        opacity={0.6}
      />

      {/* Ear panels */}
      <rect x={86} y={115} width={12} height={30} rx={5} fill="#8E8E9A" />
      <rect x={202} y={115} width={12} height={30} rx={5} fill="#8E8E9A" />

      {/* Small mouth area */}
      <MotionMouth emotion={emotion} />

      {/* Eyes */}
      <RobotEyes emotion={emotion} mouseOffset={mouseOffset} />

      {/* Antenna */}
      <RobotAntenna emotion={emotion} />
    </motion.g>
  )
}

/**
 * Small mouth that changes with emotion.
 */
function MotionMouth({ emotion }: { emotion: EmotionState }): React.JSX.Element {
  // Different mouth shapes per emotion
  const getMouthPath = (): string => {
    switch (emotion) {
      case EmotionState.Happy:
      case EmotionState.Celebrating:
        return 'M 135 172 Q 150 185 165 172' // Smile
      case EmotionState.Sad:
        return 'M 135 180 Q 150 170 165 180' // Frown
      case EmotionState.Excited:
        return 'M 135 170 Q 150 190 165 170' // Open smile
      case EmotionState.Talking:
        return 'M 140 175 Q 150 182 160 175' // Small open
      case EmotionState.Angry:
        return 'M 135 178 L 165 178' // Flat line
      case EmotionState.Sleeping:
        return 'M 140 176 Q 150 180 160 176' // Slight curve
      default:
        return 'M 140 176 Q 150 180 160 176' // Neutral slight smile
    }
  }

  return (
    <motion.path
      d={getMouthPath()}
      stroke="#636E72"
      strokeWidth={2.5}
      strokeLinecap="round"
      fill={emotion === EmotionState.Excited || emotion === EmotionState.Talking ? '#636E72' : 'none'}
      initial={false}
      animate={{ d: getMouthPath() }}
      transition={{ duration: 0.3 }}
    />
  )
}
