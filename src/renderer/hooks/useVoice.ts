/**
 * useVoice Hook
 *
 * Modular voice recognition system using the adapter pattern.
 * Phase 1 uses the Web Speech API as a placeholder implementation.
 * The VoiceAdapter interface allows swapping in Whisper/Porcupine in Phase 2.
 */
import { useEffect, useCallback, useRef } from 'react'
import { useVoiceStore } from '@/store/voiceStore'
import { useEmotionStore } from '@/store/emotionStore'
import { useChatStore } from '@/store/chatStore'
import { useSettingsStore } from '@/store/settingsStore'
import { EmotionState } from '@/types/emotions'
import { VOICE } from '@/utils/constants'
import { delay } from '@/utils/platform'

// ---- Voice Adapter Interface (for future extensibility) ----

export interface VoiceAdapter {
  start: () => void
  stop: () => void
  isSupported: () => boolean
  onResult: (callback: (transcript: string) => void) => void
  onError: (callback: (error: string) => void) => void
}

// ---- Web Speech API Adapter (Phase 1 placeholder) ----

function createWebSpeechAdapter(): VoiceAdapter | null {
  const SpeechRecognition =
    (window as unknown as { SpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition

  if (!SpeechRecognition) return null

  let recognition: SpeechRecognition | null = null
  let resultCallback: ((transcript: string) => void) | null = null
  let errorCallback: ((error: string) => void) | null = null

  return {
    start: (): void => {
      if (recognition) return

      recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = false
      recognition.lang = 'en-US'

      recognition.onresult = (event: SpeechRecognitionEvent): void => {
        const lastResult = event.results[event.results.length - 1]
        if (lastResult.isFinal) {
          const transcript = lastResult[0].transcript.trim().toLowerCase()
          resultCallback?.(transcript)
        }
      }

      recognition.onerror = (event: SpeechRecognitionErrorEvent): void => {
        errorCallback?.(event.error)
      }

      recognition.onend = (): void => {
        // Restart if still supposed to be listening
        if (recognition) {
          try {
            recognition.start()
          } catch {
            // Already started, ignore
          }
        }
      }

      try {
        recognition.start()
      } catch {
        errorCallback?.('Failed to start speech recognition')
      }
    },

    stop: (): void => {
      if (recognition) {
        recognition.onend = null
        recognition.abort()
        recognition = null
      }
    },

    isSupported: (): boolean => !!SpeechRecognition,

    onResult: (callback: (transcript: string) => void): void => {
      resultCallback = callback
    },

    onError: (callback: (error: string) => void): void => {
      errorCallback = callback
    }
  }
}

// ---- useVoice Hook ----

/**
 * Voice recognition hook with wake word detection and command processing.
 */
export function useVoice(): {
  startListening: () => void
  stopListening: () => void
  isAvailable: boolean
} {
  const voiceEnabled = useSettingsStore((s) => s.voiceEnabled)
  const {
    setListening,
    setProcessing,
    setAwake,
    setTranscript,
    setError,
    setAvailable,
    isListening,
    isAwake
  } = useVoiceStore()
  const transitionTo = useEmotionStore((s) => s.transitionTo)
  const addMessage = useChatStore((s) => s.addMessage)
  const adapterRef = useRef<VoiceAdapter | null>(null)

  // Initialize adapter
  useEffect(() => {
    const adapter = createWebSpeechAdapter()
    adapterRef.current = adapter
    setAvailable(adapter?.isSupported() ?? false)

    return (): void => {
      adapter?.stop()
    }
  }, [setAvailable])

  // Handle transcription results
  const handleResult = useCallback(
    async (transcript: string): Promise<void> => {
      setTranscript(transcript)

      // Check for wake word
      if (!isAwake && transcript.includes(VOICE.WAKE_WORD)) {
        setAwake(true)
        transitionTo(EmotionState.Listening)
        addMessage("I'm listening! 👂")

        // Auto-timeout wake state
        await delay(VOICE.LISTENING_TIMEOUT)
        if (useVoiceStore.getState().isAwake) {
          setAwake(false)
          transitionTo(EmotionState.Idle)
          addMessage("I didn't catch that. Say 'Hey Wolfy' to wake me up!")
        }
        return
      }

      // Process command if awake
      if (isAwake) {
        setAwake(false)
        setProcessing(true)
        transitionTo(EmotionState.Thinking)
        addMessage('Let me think about that... 🤔')

        // Simulate processing (placeholder for actual AI integration)
        await delay(VOICE.THINKING_DELAY)

        transitionTo(EmotionState.Talking)
        addMessage(`I heard: "${transcript}". AI responses coming in Phase 2! 🚀`)

        await delay(2000)
        setProcessing(false)
        transitionTo(EmotionState.Happy)
      }
    },
    [isAwake, setAwake, setTranscript, setProcessing, transitionTo, addMessage]
  )

  // Start/stop listening based on voiceEnabled setting
  useEffect(() => {
    const adapter = adapterRef.current
    if (!adapter) return

    if (voiceEnabled && !isListening) {
      adapter.onResult(handleResult)
      adapter.onError((error) => setError(error))
      adapter.start()
      setListening(true)
    } else if (!voiceEnabled && isListening) {
      adapter.stop()
      setListening(false)
    }
  }, [voiceEnabled, isListening, handleResult, setListening, setError])

  const startListening = useCallback((): void => {
    const adapter = adapterRef.current
    if (!adapter) return

    adapter.onResult(handleResult)
    adapter.onError((error) => setError(error))
    adapter.start()
    setListening(true)
  }, [handleResult, setListening, setError])

  const stopListening = useCallback((): void => {
    adapterRef.current?.stop()
    setListening(false)
    setAwake(false)
  }, [setListening, setAwake])

  return {
    startListening,
    stopListening,
    isAvailable: adapterRef.current?.isSupported() ?? false
  }
}
