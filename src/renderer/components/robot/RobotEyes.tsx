/**
 * RobotEyes — Large expressive eyes with mouse-tracking pupils
 *
 * The eyes are the primary expression channel. Each emotion state
 * changes the eye shape, pupil size, and blink behavior.
 */
import { motion } from 'framer-motion'
import { useState, useEffect, useCallback } from 'react'
import { EmotionState } from '@/types/emotions'
import { eyeVariants, pupilVariants } from '@/engine/animations'
import { randomBetween } from '@/utils/platform'

interface RobotEyesProps {
  emotion: EmotionState
  /** Normalized mouse offset for pupil tracking (-1 to 1) */
  mouseOffset: { x: number; y: number }
}

/** Maximum pupil displacement in SVG units */
const PUPIL_RANGE = 6

export function RobotEyes({ emotion, mouseOffset }: RobotEyesProps): React.JSX.Element {
  const [isBlinking, setIsBlinking] = useState(false)

  // Periodic blinking
  const triggerBlink = useCallback(() => {
    setIsBlinking(true)
    setTimeout(() => setIsBlinking(false), 150)
  }, [])

  useEffect(() => {
    // Don't blink when sleeping (eyes already closed)
    if (emotion === EmotionState.Sleeping) return

    const scheduleNext = (): ReturnType<typeof setTimeout> => {
      const interval = randomBetween(2000, 5000)
      return setTimeout(() => {
        triggerBlink()
        timerId = scheduleNext()
      }, interval)
    }

    let timerId = scheduleNext()
    return (): void => clearTimeout(timerId)
  }, [emotion, triggerBlink])

  // Calculate pupil position from mouse offset
  const pupilX = mouseOffset.x * PUPIL_RANGE
  const pupilY = mouseOffset.y * PUPIL_RANGE

  // Angry eyes have angled tops (achieved via clipPath)
  const isAngry = emotion === EmotionState.Angry

  // Sleep zzz particles
  const isSleeping = emotion === EmotionState.Sleeping

  return (
    <g>
      {/* Left eye */}
      <g transform="translate(120, 140)">
        {/* Eye white / socket */}
        <motion.ellipse
          cx={0}
          cy={0}
          rx={22}
          ry={26}
          fill="#FFFFFF"
          stroke="#E0E0E0"
          strokeWidth={1}
          variants={eyeVariants}
          animate={isBlinking ? { scaleY: 0.05 } : emotion}
          transition={isBlinking ? { duration: 0.08 } : undefined}
        />

        {/* Pupil */}
        <motion.g
          variants={pupilVariants}
          animate={emotion}
        >
          <motion.circle
            cx={0}
            cy={0}
            r={10}
            fill="#2D3436"
            animate={{
              cx: pupilX,
              cy: pupilY
            }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
          {/* Pupil highlight */}
          <motion.circle
            cx={-3}
            cy={-3}
            r={4}
            fill="white"
            opacity={0.8}
            animate={{
              cx: pupilX - 3,
              cy: pupilY - 3
            }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
          {/* Small secondary highlight */}
          <motion.circle
            cx={3}
            cy={4}
            r={2}
            fill="white"
            opacity={0.4}
            animate={{
              cx: pupilX + 3,
              cy: pupilY + 4
            }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
        </motion.g>

        {/* Angry eyebrow line */}
        {isAngry && (
          <motion.line
            x1={-24}
            y1={-22}
            x2={18}
            y2={-32}
            stroke="#2D3436"
            strokeWidth={4}
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </g>

      {/* Right eye */}
      <g transform="translate(180, 140)">
        {/* Eye white / socket */}
        <motion.ellipse
          cx={0}
          cy={0}
          rx={22}
          ry={26}
          fill="#FFFFFF"
          stroke="#E0E0E0"
          strokeWidth={1}
          variants={eyeVariants}
          animate={isBlinking ? { scaleY: 0.05 } : emotion}
          transition={isBlinking ? { duration: 0.08 } : undefined}
        />

        {/* Pupil */}
        <motion.g
          variants={pupilVariants}
          animate={emotion}
        >
          <motion.circle
            cx={0}
            cy={0}
            r={10}
            fill="#2D3436"
            animate={{
              cx: pupilX,
              cy: pupilY
            }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
          {/* Pupil highlight */}
          <motion.circle
            cx={-3}
            cy={-3}
            r={4}
            fill="white"
            opacity={0.8}
            animate={{
              cx: pupilX - 3,
              cy: pupilY - 3
            }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
          <motion.circle
            cx={3}
            cy={4}
            r={2}
            fill="white"
            opacity={0.4}
            animate={{
              cx: pupilX + 3,
              cy: pupilY + 4
            }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
        </motion.g>

        {/* Angry eyebrow line (mirrored) */}
        {isAngry && (
          <motion.line
            x1={24}
            y1={-22}
            x2={-18}
            y2={-32}
            stroke="#2D3436"
            strokeWidth={4}
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </g>

      {/* Happy curved eye bottoms (smile eyes) */}
      {emotion === EmotionState.Happy && (
        <g opacity={0.6}>
          <motion.path
            d="M 100 145 Q 120 155 140 145"
            stroke="#2D3436"
            strokeWidth={2}
            fill="none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
          <motion.path
            d="M 160 145 Q 180 155 200 145"
            stroke="#2D3436"
            strokeWidth={2}
            fill="none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        </g>
      )}

      {/* Sleep ZZZ particles */}
      {isSleeping && (
        <g>
          <motion.text
            x={200}
            y={110}
            fontSize={14}
            fill="#A29BFE"
            fontFamily="Inter, sans-serif"
            fontWeight="bold"
            animate={{
              y: [110, 90],
              x: [200, 210],
              opacity: [1, 0]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0 }}
          >
            z
          </motion.text>
          <motion.text
            x={210}
            y={95}
            fontSize={18}
            fill="#A29BFE"
            fontFamily="Inter, sans-serif"
            fontWeight="bold"
            animate={{
              y: [95, 70],
              x: [210, 225],
              opacity: [1, 0]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          >
            Z
          </motion.text>
          <motion.text
            x={225}
            y={75}
            fontSize={22}
            fill="#A29BFE"
            fontFamily="Inter, sans-serif"
            fontWeight="bold"
            animate={{
              y: [75, 45],
              x: [225, 245],
              opacity: [1, 0]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
          >
            Z
          </motion.text>
        </g>
      )}
    </g>
  )
}
