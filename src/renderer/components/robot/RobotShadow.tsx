/**
 * RobotShadow — Drop shadow beneath the robot
 *
 * A blurred ellipse that scales with the robot's breathing/bouncing
 * animations to ground the character visually.
 */
import { motion } from 'framer-motion'
import { EmotionState } from '@/types/emotions'
import { shadowVariants } from '@/engine/animations'

interface RobotShadowProps {
  emotion: EmotionState
}

export function RobotShadow({ emotion }: RobotShadowProps): React.JSX.Element {
  return (
    <motion.ellipse
      cx={150}
      cy={380}
      rx={55}
      ry={8}
      fill="rgba(0, 0, 0, 0.3)"
      filter="url(#shadow-blur)"
      variants={shadowVariants}
      animate={emotion}
    />
  )
}
