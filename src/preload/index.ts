/**
 * Preload Script
 *
 * Bridges the main process and renderer process via contextBridge.
 * Only exposes necessary, typed methods — never raw Node.js APIs.
 */
import { contextBridge, ipcRenderer } from 'electron'
import { IPC_CHANNELS } from '../main/ipc/channels'

/** Typed API exposed to the renderer as window.wolfy */
const wolfyAPI = {
  dragWindow: (deltaX: number, deltaY: number): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.WINDOW_DRAG_MOVE, deltaX, deltaY)
  },

  setClickThrough: (enabled: boolean): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.WINDOW_SET_CLICK_THROUGH, enabled)
  },

  setAlwaysOnTop: (enabled: boolean): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.WINDOW_SET_ALWAYS_ON_TOP, enabled)
  },

  setWindowSize: (width: number, height: number): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.WINDOW_SET_SIZE, width, height)
  },

  getWindowPosition: (): Promise<{ x: number; y: number }> => {
    return ipcRenderer.invoke(IPC_CHANNELS.WINDOW_GET_POSITION)
  },

  getSettings: (): Promise<Record<string, unknown>> => {
    return ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_GET)
  },

  setSetting: (key: string, value: unknown): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_SET, key, value)
  },

  resetSettings: (): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_RESET)
  },

  setAutoLaunch: (enabled: boolean): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.APP_SET_AUTO_LAUNCH, enabled)
  },

  quit: (): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.APP_QUIT)
  },

  getVersion: (): Promise<string> => {
    return ipcRenderer.invoke(IPC_CHANNELS.APP_GET_VERSION)
  },

  openSettings: (): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_WINDOW_OPEN)
  }
}

// Expose the API to the renderer
contextBridge.exposeInMainWorld('wolfy', wolfyAPI)
