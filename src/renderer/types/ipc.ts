/** IPC API types exposed to the renderer via contextBridge */
export interface WolfyAPI {
  /** Move the window by a delta from the current position */
  dragWindow: (deltaX: number, deltaY: number) => Promise<void>
  /** Toggle whether clicks pass through the window */
  setClickThrough: (enabled: boolean) => Promise<void>
  /** Set the always-on-top state */
  setAlwaysOnTop: (enabled: boolean) => Promise<void>
  /** Resize the main window */
  setWindowSize: (width: number, height: number) => Promise<void>
  /** Get the current window position */
  getWindowPosition: () => Promise<{ x: number; y: number }>
  /** Get all persisted settings */
  getSettings: () => Promise<Record<string, unknown>>
  /** Update a setting value */
  setSetting: (key: string, value: unknown) => Promise<void>
  /** Reset settings to defaults */
  resetSettings: () => Promise<void>
  /** Set auto-launch on boot */
  setAutoLaunch: (enabled: boolean) => Promise<void>
  /** Quit the application */
  quit: () => Promise<void>
  /** Get app version */
  getVersion: () => Promise<string>
  /** Open the settings window */
  openSettings: () => Promise<void>
}

/** Augment the global Window interface */
declare global {
  interface Window {
    wolfy: WolfyAPI
  }
}
