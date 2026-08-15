/**
 * Window Manager
 *
 * Creates and configures the transparent, frameless, always-on-top companion window.
 * Handles window positioning, sizing, and click-through behavior.
 */
import { BrowserWindow, screen } from 'electron'
import { join } from 'path'
import { is } from '@electron-toolkit/utils'

/** Default window dimensions */
const DEFAULT_WIDTH = 300
const DEFAULT_HEIGHT = 400

/**
 * Create the main companion window with transparent, frameless configuration.
 */
export function createMainWindow(): BrowserWindow {
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize

  const mainWindow = new BrowserWindow({
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
    x: Math.round((screenWidth - DEFAULT_WIDTH) / 2),
    y: Math.round((screenHeight - DEFAULT_HEIGHT) / 2),

    // Transparent frameless window
    transparent: true,
    frame: false,
    hasShadow: false,

    // Always on top of other windows
    alwaysOnTop: true,
    skipTaskbar: true,

    // Allow resizing but no min constraints for the companion
    resizable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,

    // Visual settings
    backgroundColor: '#00000000',
    roundedCorners: false,

    // macOS-specific
    vibrancy: undefined,
    visualEffectState: undefined,
    titleBarStyle: 'hidden',
    trafficLightPosition: { x: -100, y: -100 }, // Hide traffic lights off-screen

    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false // Keep animations smooth when in background
    }
  })

  // Remove the menu bar
  mainWindow.setMenu(null)

  // Ensure window is visible on all workspaces (macOS)
  if (process.platform === 'darwin') {
    mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  }

  // Load the renderer
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  // Open devtools in development
  if (is.dev) {
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  }

  return mainWindow
}
