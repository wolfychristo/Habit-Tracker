/**
 * Voice Store
 *
 * Tracks the state of the voice recognition system.
 */
import { create } from 'zustand'

export interface VoiceStore {
  /** Whether the voice system is actively listening */
  isListening: boolean
  /** Whether a command is being processed */
  isProcessing: boolean
  /** Whether the wake word was detected */
  isAwake: boolean
  /** The last transcript received */
  lastTranscript: string
  /** Error message if voice recognition failed */
  error: string | null
  /** Whether the voice system is available */
  isAvailable: boolean

  setListening: (value: boolean) => void
  setProcessing: (value: boolean) => void
  setAwake: (value: boolean) => void
  setTranscript: (value: string) => void
  setError: (value: string | null) => void
  setAvailable: (value: boolean) => void
  reset: () => void
}

export const useVoiceStore = create<VoiceStore>((set) => ({
  isListening: false,
  isProcessing: false,
  isAwake: false,
  lastTranscript: '',
  error: null,
  isAvailable: false,

  setListening: (value: boolean): void => set({ isListening: value }),
  setProcessing: (value: boolean): void => set({ isProcessing: value }),
  setAwake: (value: boolean): void => set({ isAwake: value }),
  setTranscript: (value: string): void => set({ lastTranscript: value }),
  setError: (value: string | null): void => set({ error: value }),
  setAvailable: (value: boolean): void => set({ isAvailable: value }),

  reset: (): void =>
    set({
      isListening: false,
      isProcessing: false,
      isAwake: false,
      lastTranscript: '',
      error: null
    })
}))
