/**
 * Renderer IPC Wrapper
 *
 * Typed convenience functions for calling the wolfy API
 * from the renderer process. Falls back gracefully when
 * running outside Electron (e.g., in a browser for dev).
 */
import { isElectron } from '@/utils/platform'
import type { WolfySettings } from '@/types/settings'

/**
 * Safely call a wolfy API method, returning undefined if not in Electron.
 */
async function safeCall<T>(fn: () => Promise<T>): Promise<T | undefined> {
  if (!isElectron()) {
    console.warn('[IPC] Not in Electron context, skipping call')
    return undefined
  }
  try {
    return await fn()
  } catch (error) {
    console.error('[IPC] Call failed:', error)
    return undefined
  }
}

export const ipc = {
  dragWindow: (deltaX: number, deltaY: number): Promise<void | undefined> =>
    safeCall(() => window.wolfy.dragWindow(deltaX, deltaY)),

  setClickThrough: (enabled: boolean): Promise<void | undefined> =>
    safeCall(() => window.wolfy.setClickThrough(enabled)),

  setAlwaysOnTop: (enabled: boolean): Promise<void | undefined> =>
    safeCall(() => window.wolfy.setAlwaysOnTop(enabled)),

  setWindowSize: (width: number, height: number): Promise<void | undefined> =>
    safeCall(() => window.wolfy.setWindowSize(width, height)),

  getWindowPosition: (): Promise<{ x: number; y: number } | undefined> =>
    safeCall(() => window.wolfy.getWindowPosition()),

  getSettings: (): Promise<Record<string, unknown> | undefined> =>
    safeCall(() => window.wolfy.getSettings()),

  setSetting: (key: string, value: unknown): Promise<void | undefined> =>
    safeCall(() => window.wolfy.setSetting(key, value)),

  resetSettings: (): Promise<void | undefined> =>
    safeCall(() => window.wolfy.resetSettings()),

  setAutoLaunch: (enabled: boolean): Promise<void | undefined> =>
    safeCall(() => window.wolfy.setAutoLaunch(enabled)),

  quit: (): Promise<void | undefined> =>
    safeCall(() => window.wolfy.quit()),

  getVersion: (): Promise<string | undefined> =>
    safeCall(() => window.wolfy.getVersion())
}
