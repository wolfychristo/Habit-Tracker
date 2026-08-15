/**
 * ChatBubble — Floating speech bubble above the robot
 *
 * Displays messages from the robot with typewriter animation,
 * smooth enter/exit transitions, and auto-dismiss.
 */
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useChatStore } from '@/store/chatStore'
import { CHAT_TIMING } from '@/utils/constants'

export function ChatBubble(): React.JSX.Element {
  const activeMessage = useChatStore((s) => s.activeMessage)
  const dismissActive = useChatStore((s) => s.dismissActive)

  return (
    <AnimatePresence mode="wait">
      {activeMessage && (
        <motion.div
          key={activeMessage.id}
          className="absolute top-0 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <div
            className="relative bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg
                        border border-gray-100 max-w-[220px] text-center cursor-pointer"
            onClick={dismissActive}
            data-no-drag
          >
            {/* Chat bubble tail */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 
                          bg-white/95 border-r border-b border-gray-100 
                          rotate-45 -z-10" />

            <TypewriterText text={activeMessage.text} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/**
 * TypewriterText — Reveals text character by character.
 */
function TypewriterText({ text }: { text: string }): React.JSX.Element {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    setDisplayedText('')
    setIsComplete(false)

    let index = 0
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        index++
      } else {
        setIsComplete(true)
        clearInterval(interval)
      }
    }, CHAT_TIMING.TYPEWRITER_SPEED)

    return (): void => clearInterval(interval)
  }, [text])

  return (
    <span className="text-sm font-medium text-gray-700 leading-relaxed">
      {displayedText}
      {!isComplete && (
        <motion.span
          className="inline-block w-0.5 h-4 bg-wolfy-primary ml-0.5 align-middle"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      )}
    </span>
  )
}
