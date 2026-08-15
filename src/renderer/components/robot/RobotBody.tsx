/**
 * RobotBody — The main body, arms, and feet of the robot
 *
 * A rounded pill-shaped body with metallic gradient, stubby arms,
 * and rounded feet. Breathing animation drives the overall feel.
 */
import { motion } from 'framer-motion'
import { EmotionState } from '@/types/emotions'
import { bodyVariants, leftArmVariants, rightArmVariants } from '@/engine/animations'
import { IdleBehavior } from '@/types/emotions'

interface RobotBodyProps {
  emotion: EmotionState
  activeBehavior: IdleBehavior | null
}

export function RobotBody({ emotion, activeBehavior }: RobotBodyProps): React.JSX.Element {
  // Determine if idle bounce override applies
  const shouldBounce = emotion === EmotionState.Idle && activeBehavior === IdleBehavior.SmallBounce
  const shouldWiggle = emotion === EmotionState.Idle && activeBehavior === IdleBehavior.Wiggle

  return (
    <motion.g
      variants={bodyVariants}
      animate={
        shouldBounce
          ? { y: [0, -6, 0], transition: { duration: 0.4, ease: 'easeInOut' } }
          : shouldWiggle
            ? { rotate: [0, -3, 3, -3, 0], transition: { duration: 0.5, ease: 'easeInOut' } }
            : emotion
      }
      style={{ originX: '150px', originY: '250px' }}
    >
      {/* Main body — rounded rectangle */}
      <motion.rect
        x={108}
        y={170}
        width={84}
        height={120}
        rx={35}
        ry={35}
        fill="url(#body-gradient)"
        stroke="#B8B8C8"
        strokeWidth={1.5}
      />

      {/* Chest panel — decorative lighter inset */}
      <rect
        x={125}
        y={195}
        width={50}
        height={40}
        rx={15}
        fill="url(#chest-gradient)"
        opacity={0.5}
      />

      {/* Chest indicator light */}
      <motion.circle
        cx={150}
        cy={210}
        r={5}
        fill={emotion === EmotionState.Sleeping ? '#636E72' : '#00CEC9'}
        animate={{
          opacity: emotion === EmotionState.Sleeping ? [0.3, 0.5, 0.3] : [0.7, 1, 0.7],
          scale: emotion === EmotionState.Sleeping ? 0.8 : [1, 1.1, 1]
        }}
        transition={{ duration: emotion === EmotionState.Sleeping ? 3 : 1.5, repeat: Infinity }}
      />

      {/* Belly button / vent lines */}
      <line x1={138} y1={230} x2={162} y2={230} stroke="#B8B8C8" strokeWidth={1} opacity={0.5} />
      <line x1={141} y1={236} x2={159} y2={236} stroke="#B8B8C8" strokeWidth={1} opacity={0.4} />
      <line x1={144} y1={242} x2={156} y2={242} stroke="#B8B8C8" strokeWidth={1} opacity={0.3} />

      {/* Left arm */}
      <motion.g
        variants={leftArmVariants}
        animate={emotion}
        style={{ originX: '108px', originY: '210px' }}
      >
        {/* Upper arm */}
        <rect x={82} y={200} width={30} height={14} rx={7} fill="url(#body-gradient)" stroke="#B8B8C8" strokeWidth={1} />
        {/* Hand — small circle */}
        <circle cx={82} cy={207} r={9} fill="url(#body-gradient)" stroke="#B8B8C8" strokeWidth={1} />
        {/* Hand highlight */}
        <circle cx={80} cy={205} r={3} fill="white" opacity={0.2} />
      </motion.g>

      {/* Right arm */}
      <motion.g
        variants={rightArmVariants}
        animate={emotion}
        style={{ originX: '192px', originY: '210px' }}
      >
        {/* Upper arm */}
        <rect x={188} y={200} width={30} height={14} rx={7} fill="url(#body-gradient)" stroke="#B8B8C8" strokeWidth={1} />
        {/* Hand */}
        <circle cx={218} cy={207} r={9} fill="url(#body-gradient)" stroke="#B8B8C8" strokeWidth={1} />
        <circle cx={220} cy={205} r={3} fill="white" opacity={0.2} />
      </motion.g>

      {/* Left foot */}
      <motion.ellipse
        cx={130}
        cy={293}
        rx={18}
        ry={10}
        fill="url(#body-gradient)"
        stroke="#B8B8C8"
        strokeWidth={1}
        animate={
          emotion === EmotionState.Celebrating
            ? { rotate: [0, -10, 0], transition: { duration: 0.4, repeat: Infinity, delay: 0.1 } }
            : { rotate: 0 }
        }
      />

      {/* Right foot */}
      <motion.ellipse
        cx={170}
        cy={293}
        rx={18}
        ry={10}
        fill="url(#body-gradient)"
        stroke="#B8B8C8"
        strokeWidth={1}
        animate={
          emotion === EmotionState.Celebrating
            ? { rotate: [0, 10, 0], transition: { duration: 0.4, repeat: Infinity } }
            : { rotate: 0 }
        }
      />

      {/* Leg connectors */}
      <rect x={124} y={282} width={12} height={12} rx={4} fill="url(#body-gradient)" stroke="#B8B8C8" strokeWidth={1} />
      <rect x={164} y={282} width={12} height={12} rx={4} fill="url(#body-gradient)" stroke="#B8B8C8" strokeWidth={1} />
    </motion.g>
  )
}
