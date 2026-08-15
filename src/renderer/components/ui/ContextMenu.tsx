/**
 * ContextMenu — Right-click menu for the robot
 *
 * Provides quick actions: emotion testing, sleep, settings, quit.
 */
import { motion, AnimatePresence } from 'framer-motion'
import { useCallback } from 'react'
import { EmotionState } from '@/types/emotions'
import { useEmotionStore } from '@/store/emotionStore'
import { useChatStore } from '@/store/chatStore'
import { isElectron } from '@/utils/platform'

interface ContextMenuProps {
  isOpen: boolean
  position: { x: number; y: number }
  onClose: () => void
  onOpenSettings: () => void
}

interface MenuItem {
  label: string
  icon: string
  action: () => void
  separator?: boolean
}

export function ContextMenu({ isOpen, position, onClose, onOpenSettings }: ContextMenuProps): React.JSX.Element {
  const transitionTo = useEmotionStore((s) => s.transitionTo)
  const addMessage = useChatStore((s) => s.addMessage)

  const handleEmotion = useCallback(
    (emotion: EmotionState, message: string): void => {
      transitionTo(emotion)
      addMessage(message)
      onClose()
    },
    [transitionTo, addMessage, onClose]
  )

  const menuItems: MenuItem[] = [
    {
      label: 'Say Hello',
      icon: '👋',
      action: (): void => handleEmotion(EmotionState.Happy, 'Hello there! 😊')
    },
    {
      label: 'Dance!',
      icon: '💃',
      action: (): void => handleEmotion(EmotionState.Celebrating, "Let's party! 🎉")
    },
    {
      label: 'Think',
      icon: '🤔',
      action: (): void => handleEmotion(EmotionState.Thinking, 'Hmm, let me think...')
    },
    {
      label: 'Sleep',
      icon: '😴',
      action: (): void => handleEmotion(EmotionState.Sleeping, 'Goodnight... 💤'),
      separator: true
    },
    {
      label: 'Settings',
      icon: '⚙️',
      action: (): void => {
        onOpenSettings()
        onClose()
      }
    },
    {
      label: 'Quit',
      icon: '👋',
      action: (): void => {
        if (isElectron()) {
          window.wolfy.quit()
        }
        onClose()
      }
    }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop to catch clicks outside */}
          <div
            className="fixed inset-0 z-[100]"
            onClick={onClose}
            onContextMenu={(e): void => {
              e.preventDefault()
              onClose()
            }}
          />

          <motion.div
            className="fixed z-[101] min-w-[160px]"
            style={{ left: position.x, top: position.y }}
            initial={{ opacity: 0, scale: 0.9, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -5 }}
            transition={{ duration: 0.15 }}
            data-no-drag
          >
            <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-200 py-1.5 overflow-hidden">
              {menuItems.map((item, index) => (
                <div key={item.label}>
                  {item.separator && index > 0 && (
                    <div className="h-px bg-gray-200 mx-2 my-1" />
                  )}
                  <button
                    className="w-full px-3 py-1.5 text-left text-sm text-gray-700 
                             hover:bg-wolfy-primary/10 hover:text-wolfy-primary
                             flex items-center gap-2 transition-colors duration-100"
                    onClick={item.action}
                  >
                    <span className="text-base">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
