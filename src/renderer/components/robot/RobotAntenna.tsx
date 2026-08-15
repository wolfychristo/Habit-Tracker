/**
 * RobotAntenna — Glowing antenna on top of the robot's head
 *
 * A small stalk with a pulsing orb that changes color based on emotion.
 */
import { motion } from 'framer-motion'
import { EmotionState } from '@/types/emotions'
import { antennaVariants } from '@/engine/animations'
import { EMOTION_CONFIGS } from '@/engine/emotions'

interface RobotAntennaProps {
  emotion: EmotionState
}

export function RobotAntenna({ emotion }: RobotAntennaProps): React.JSX.Element {
  const config = EMOTION_CONFIGS[emotion]
  const glowColor = config.glowColor

  return (
    <g>
      {/* Antenna stalk */}
      <motion.line
        x1={150}
        y1={88}
        x2={150}
        y2={60}
        stroke="#8E8E9A"
        strokeWidth={3}
        strokeLinecap="round"
        animate={{
          x2: emotion === EmotionState.Curious ? 155 : emotion === EmotionState.Thinking ? 145 : 150
        }}
        transition={{ duration: 0.4, type: 'spring' }}
      />

      {/* Antenna glow (outer — large blur) */}
      <motion.circle
        cx={150}
        cy={55}
        r={12}
        fill={glowColor}
        filter="url(#antenna-glow)"
        variants={antennaVariants}
        animate={emotion}
      />

      {/* Antenna orb (inner — solid) */}
      <motion.circle
        cx={150}
        cy={55}
        r={6}
        fill={glowColor}
        animate={{
          fill: glowColor
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Highlight dot */}
      <circle cx={148} cy={52} r={2} fill="white" opacity={0.7} />
    </g>
  )
}
