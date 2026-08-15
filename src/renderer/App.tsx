/**
 * App — Root Application Component
 *
 * Wires together the robot, chat bubble, context menu, settings,
 * and voice system into a cohesive desktop companion.
 */
import { useState, useCallback, useEffect } from 'react'
import { Robot } from '@/components/robot/Robot'
import { ChatBubble } from '@/components/chat/ChatBubble'
import { ContextMenu } from '@/components/ui/ContextMenu'
import { SettingsWindow } from '@/components/settings/SettingsWindow'
import { useVoice } from '@/hooks/useVoice'
import { useSettingsStore } from '@/store/settingsStore'
import { useChatStore } from '@/store/chatStore'
import { useEmotionStore } from '@/store/emotionStore'
import { EmotionState } from '@/types/emotions'

export default function App(): React.JSX.Element {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [contextMenu, setContextMenu] = useState<{
    isOpen: boolean
    position: { x: number; y: number }
  }>({ isOpen: false, position: { x: 0, y: 0 } })

  // Initialize stores
  const loadSettings = useSettingsStore((s) => s.loadSettings)
  const opacity = useSettingsStore((s) => s.opacity)
  const addMessage = useChatStore((s) => s.addMessage)
  const transitionTo = useEmotionStore((s) => s.transitionTo)

  // Initialize voice system
  useVoice()

  // Load settings on mount
  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  // Show welcome message on first render
  useEffect(() => {
    const timer = setTimeout(() => {
      addMessage('Hey! I\'m Wolfy! 🐺✨')
      transitionTo(EmotionState.Happy)
    }, 1000)
    return (): void => clearTimeout(timer)
  }, [addMessage, transitionTo])

  // Handle right-click context menu
  const handleContextMenu = useCallback((e: React.MouseEvent): void => {
    e.preventDefault()
    setContextMenu({
      isOpen: true,
      position: { x: e.clientX, y: e.clientY }
    })
  }, [])

  return (
    <div
      className="w-full h-full relative"
      onContextMenu={handleContextMenu}
      style={{ opacity }}
    >
      {/* Chat bubble — positioned above the robot */}
      <div className="absolute top-2 left-0 right-0 z-50">
        <ChatBubble />
      </div>

      {/* Robot character */}
      <div className="w-full h-full flex items-center justify-center pt-8">
        <Robot />
      </div>

      {/* Context menu */}
      <ContextMenu
        isOpen={contextMenu.isOpen}
        position={contextMenu.position}
        onClose={(): void => setContextMenu({ ...contextMenu, isOpen: false })}
        onOpenSettings={(): void => setIsSettingsOpen(true)}
      />

      {/* Settings window */}
      <SettingsWindow
        isOpen={isSettingsOpen}
        onClose={(): void => setIsSettingsOpen(false)}
      />
    </div>
  )
}
