/**
 * Chat Store
 *
 * Manages the queue of chat bubble messages displayed by the robot.
 * Supports sequential display with auto-dismiss.
 */
import { create } from 'zustand'
import { CHAT_TIMING } from '@/utils/constants'

export interface ChatMessage {
  id: string
  text: string
  /** Duration to display in ms (0 = indefinite) */
  duration: number
  /** Timestamp when the message was created */
  createdAt: number
}

interface ChatStore {
  /** Currently displayed message */
  activeMessage: ChatMessage | null
  /** Queue of pending messages */
  queue: ChatMessage[]
  /** Auto-dismiss timer ID */
  dismissTimerId: ReturnType<typeof setTimeout> | null

  /** Add a message to the queue (or display immediately if nothing active) */
  addMessage: (text: string, duration?: number) => void
  /** Dismiss the currently active message and show next in queue */
  dismissActive: () => void
  /** Clear all messages */
  clearAll: () => void
}

let messageIdCounter = 0

export const useChatStore = create<ChatStore>((set, get) => ({
  activeMessage: null,
  queue: [],
  dismissTimerId: null,

  addMessage: (text: string, duration = CHAT_TIMING.DEFAULT_DURATION): void => {
    const message: ChatMessage = {
      id: `msg-${++messageIdCounter}`,
      text,
      duration,
      createdAt: Date.now()
    }

    const { activeMessage, dismissTimerId } = get()

    if (!activeMessage) {
      // No active message — display immediately
      set({ activeMessage: message })

      // Set auto-dismiss if duration > 0
      if (duration > 0) {
        const timerId = setTimeout(() => {
          get().dismissActive()
        }, duration)
        set({ dismissTimerId: timerId })
      }
    } else {
      // Queue it
      set((state) => ({ queue: [...state.queue, message] }))
    }
  },

  dismissActive: (): void => {
    const { dismissTimerId, queue } = get()

    // Clear any existing timer
    if (dismissTimerId) {
      clearTimeout(dismissTimerId)
    }

    if (queue.length > 0) {
      // Show next message from queue
      const [next, ...remaining] = queue
      set({
        activeMessage: next,
        queue: remaining,
        dismissTimerId: null
      })

      // Set auto-dismiss for the new message
      if (next.duration > 0) {
        const timerId = setTimeout(() => {
          get().dismissActive()
        }, next.duration)
        set({ dismissTimerId: timerId })
      }
    } else {
      // No more messages
      set({
        activeMessage: null,
        dismissTimerId: null
      })
    }
  },

  clearAll: (): void => {
    const { dismissTimerId } = get()
    if (dismissTimerId) {
      clearTimeout(dismissTimerId)
    }
    set({
      activeMessage: null,
      queue: [],
      dismissTimerId: null
    })
  }
}))
