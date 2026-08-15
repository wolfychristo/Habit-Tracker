/**
 * IPC Handlers
 *
 * Registers all main-process IPC handlers for window management,
 * settings persistence, and app lifecycle operations.
 */
import { ipcMain, app, BrowserWindow } from 'electron'
import { IPC_CHANNELS } from './channels'
import Store from 'electron-store'

/** Persistent settings store */
const store = new Store({
  name: 'wolfy-settings',
  defaults: {
    voiceEnabled: false,
    startOnBoot: false,
    animationSpeed: 1.0,
    theme: 'dark',
    robotSize: 'medium',
    alwaysOnTop: true,
    micPermission: 'prompt',
    clickThroughWhenIdle: false,
    opacity: 1.0
  }
})

/**
 * Register all IPC handlers.
 * @param getWindow - Getter for the main BrowserWindow instance
 */
export function registerIpcHandlers(getWindow: () => BrowserWindow | null): void {
  // --- Window Management ---

  ipcMain.handle(IPC_CHANNELS.WINDOW_DRAG_MOVE, (_event, deltaX: number, deltaY: number) => {
    const win = getWindow()
    if (!win) return

    const [currentX, currentY] = win.getPosition()
    win.setPosition(currentX + deltaX, currentY + deltaY)
  })

  ipcMain.handle(IPC_CHANNELS.WINDOW_SET_CLICK_THROUGH, (_event, enabled: boolean) => {
    const win = getWindow()
    if (!win) return

    if (enabled) {
      win.setIgnoreMouseEvents(true, { forward: true })
    } else {
      win.setIgnoreMouseEvents(false)
    }
  })

  ipcMain.handle(IPC_CHANNELS.WINDOW_SET_ALWAYS_ON_TOP, (_event, enabled: boolean) => {
    const win = getWindow()
    if (!win) return
    win.setAlwaysOnTop(enabled)
  })

  ipcMain.handle(IPC_CHANNELS.WINDOW_SET_SIZE, (_event, width: number, height: number) => {
    const win = getWindow()
    if (!win) return
    win.setSize(width, height)
  })

  ipcMain.handle(IPC_CHANNELS.WINDOW_GET_POSITION, () => {
    const win = getWindow()
    if (!win) return { x: 0, y: 0 }
    const [x, y] = win.getPosition()
    return { x, y }
  })

  // --- Settings ---

  ipcMain.handle(IPC_CHANNELS.SETTINGS_GET, () => {
    return store.store
  })

  ipcMain.handle(IPC_CHANNELS.SETTINGS_SET, (_event, key: string, value: unknown) => {
    store.set(key, value)
  })

  ipcMain.handle(IPC_CHANNELS.SETTINGS_RESET, () => {
    store.clear()
  })

  // --- App Lifecycle ---

  ipcMain.handle(IPC_CHANNELS.APP_QUIT, () => {
    ;(app as { isQuitting?: boolean }).isQuitting = true
    app.quit()
  })

  ipcMain.handle(IPC_CHANNELS.APP_SET_AUTO_LAUNCH, (_event, enabled: boolean) => {
    app.setLoginItemSettings({
      openAtLogin: enabled,
      openAsHidden: true
    })
  })

  ipcMain.handle(IPC_CHANNELS.APP_GET_VERSION, () => {
    return app.getVersion()
  })
}
