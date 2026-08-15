/**
 * Wolfy — Electron Main Process Entry
 *
 * Sets up the transparent, frameless companion window, system tray,
 * and IPC handlers for communication with the renderer.
 */
import { app, BrowserWindow } from 'electron'
import { createMainWindow } from './window'
import { createTray } from './tray'
import { registerIpcHandlers } from './ipc/handlers'

/** Singleton reference to the main window */
let mainWindow: BrowserWindow | null = null

/** Flag to track quitting state */
let isQuitting = false

/**
 * Initialize the application once Electron is ready.
 */
async function bootstrap(): Promise<void> {
  // Register IPC handlers before creating windows
  registerIpcHandlers(() => mainWindow)

  // Create the transparent companion window
  mainWindow = createMainWindow()

  // Create the system tray icon
  createTray(mainWindow)

  // Handle window close — hide to tray instead of quitting
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      if (mainWindow) mainWindow.hide()
    }
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// On macOS, re-create window when dock icon is clicked
app.on('activate', () => {
  if (mainWindow === null) {
    mainWindow = createMainWindow()
  } else {
    mainWindow.show()
  }
})

// Mark the app as quitting so the close handler lets it through
app.on('before-quit', () => {
  isQuitting = true
})

// Wait for Electron to be ready, then bootstrap
app.whenReady().then(bootstrap)
