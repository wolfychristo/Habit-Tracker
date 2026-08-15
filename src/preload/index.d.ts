/**
 * Type declarations for the preload API exposed via contextBridge.
 * This file is included in tsconfig.web.json so the renderer can
 * access window.wolfy with full type safety.
 */
import type { WolfyAPI } from '../renderer/types/ipc'

declare global {
  interface Window {
    wolfy: WolfyAPI
  }
}
