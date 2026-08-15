/**
 * Robot — Main robot container component
 *
 * Assembles all robot sub-components into a unified SVG character.
 * Handles interaction events (click, double-click, right-click, hover)
 * and provides mouse tracking context and drag behavior.
 */
import { useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EmotionState } from '@/types/emotions'
import { useEmotionStore } from '@/store/emotionStore'
import { useChatStore } from '@/store/chatStore'
import { useMouseTracking } from '@/hooks/useMouseTracking'
import { useDrag } from '@/hooks/useDrag'
import { useIdleBehavior } from '@/hooks/useIdleBehavior'
import { useSettingsStore } from '@/store/settingsStore'
import { ROBOT_VIEWBOX } from '@/utils/constants'
import { RobotHead } from './RobotHead'
import { RobotBody } from './RobotBody'
import { RobotShadow } from './RobotShadow'
import { EMOTION_CONFIGS } from '@/engine/emotions'

export function Robot(): React.JSX.Element {
  const robotRef = useRef<SVGSVGElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Stores
  const emotion = useEmotionStore((s) => s.current)
  const transitionTo = useEmotionStore((s) => s.transitionTo)
  const addMessage = useChatStore((s) => s.addMessage)
  const animationSpeed = useSettingsStore((s) => s.animationSpeed)

  // Hooks
  const mouseOffset = useMouseTracking(robotRef, {
    enabled: emotion !== EmotionState.Sleeping
  })
  const { isDragging, onMouseDown } = useDrag()
  const { activeBehavior } = useIdleBehavior()

  // Get emotion config for glow color
  const emotionConfig = EMOTION_CONFIGS[emotion]

  // --- Interaction Handlers ---

  const handleClick = useCallback((): void => {
    if (isDragging) return

    if (emotion === EmotionState.Sleeping) {
      transitionTo(EmotionState.Idle)
      addMessage('*yawn* Good morning! ☀️')
      return
    }

    transitionTo(EmotionState.Happy)
    const greetings = [
      'Hello! 👋',
      'Hey there! 😊',
      'Hi! How can I help?',
      "That tickles! 😄",
      "What's up? 🤖"
    ]
    addMessage(greetings[Math.floor(Math.random() * greetings.length)])
  }, [isDragging, emotion, transitionTo, addMessage])

  const handleDoubleClick = useCallback((): void => {
    transitionTo(EmotionState.Celebrating)
    addMessage('Woohoo! 🎉🎊')
  }, [transitionTo, addMessage])

  const handleMouseEnter = useCallback((): void => {
    setIsHovered(true)
    if (emotion === EmotionState.Idle) {
      transitionTo(EmotionState.Curious)
    }
  }, [emotion, transitionTo])

  const handleMouseLeave = useCallback((): void => {
    setIsHovered(false)
  }, [])

  return (
    <motion.svg
      ref={robotRef}
      viewBox={`0 0 ${ROBOT_VIEWBOX.WIDTH} ${ROBOT_VIEWBOX.HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        filter: `drop-shadow(0 0 ${isHovered ? '15px' : '8px'} ${emotionConfig.glowColor}40)`
      }}
      onMouseDown={onMouseDown}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
    >
      {/* SVG Definitions — gradients and filters */}
      <defs>
        {/* Body metallic gradient */}
        <linearGradient id="body-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8C8D8" />
          <stop offset="30%" stopColor="#A8A8BC" />
          <stop offset="70%" stopColor="#9898AE" />
          <stop offset="100%" stopColor="#B8B8CC" />
        </linearGradient>

        {/* Head gradient — slightly lighter */}
        <linearGradient id="head-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D0D0E0" />
          <stop offset="50%" stopColor="#B8B8CC" />
          <stop offset="100%" stopColor="#C0C0D4" />
        </linearGradient>

        {/* Face plate — inner lighter area */}
        <radialGradient id="faceplate-gradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8E8F0" />
          <stop offset="100%" stopColor="#D0D0DE" />
        </radialGradient>

        {/* Chest panel gradient */}
        <linearGradient id="chest-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D8D8E8" />
          <stop offset="100%" stopColor="#C0C0D0" />
        </linearGradient>

        {/* Shadow blur filter */}
        <filter id="shadow-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
        </filter>

        {/* Antenna glow filter */}
        <filter id="antenna-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
        </filter>

        {/* Outer glow filter for the whole robot */}
        <filter id="robot-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 0 0.91  0 0 0 0.15 0"
          />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Shadow */}
      <RobotShadow emotion={emotion} />

      {/* Main robot group with overall animations */}
      <motion.g
        filter="url(#robot-glow)"
        animate={{
          // Global animation speed multiplier
          transition: { duration: 1 / animationSpeed }
        }}
      >
        {/* Body */}
        <RobotBody emotion={emotion} activeBehavior={activeBehavior} />

        {/* Head (includes eyes + antenna) */}
        <RobotHead
          emotion={emotion}
          mouseOffset={mouseOffset}
          activeBehavior={activeBehavior}
        />
      </motion.g>
    </motion.svg>
  )
}
