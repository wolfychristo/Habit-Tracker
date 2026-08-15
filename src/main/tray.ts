/**
 * System Tray
 *
 * Creates a system tray icon with a context menu for quick actions.
 */
import { Tray, Menu, BrowserWindow, app, nativeImage, NativeImage } from 'electron'
import { join } from 'path'

let tray: Tray | null = null

/**
 * Create the system tray icon and context menu.
 */
export function createTray(mainWindow: BrowserWindow): void {
  // Create a simple tray icon — 16x16 circle for now
  const iconPath = join(__dirname, '../../resources/icon.png')
  let trayIcon: NativeImage

  try {
    trayIcon = nativeImage.createFromPath(iconPath)
    if (trayIcon.isEmpty()) {
      trayIcon = createFallbackIcon()
    }
  } catch {
    trayIcon = createFallbackIcon()
  }

  // Resize for tray (16x16 on Windows, 22x22 on macOS)
  const size = process.platform === 'darwin' ? 22 : 16
  trayIcon = trayIcon.resize({ width: size, height: size })

  tray = new Tray(trayIcon)
  tray.setToolTip('Wolfy — Your AI Companion')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show Wolfy',
      click: (): void => {
        mainWindow.show()
        mainWindow.focus()
      }
    },
    {
      label: 'Hide Wolfy',
      click: (): void => {
        mainWindow.hide()
      }
    },
    { type: 'separator' },
    {
      label: 'Always on Top',
      type: 'checkbox',
      checked: mainWindow.isAlwaysOnTop(),
      click: (menuItem): void => {
        mainWindow.setAlwaysOnTop(menuItem.checked)
      }
    },
    { type: 'separator' },
    {
      label: 'Quit Wolfy',
      click: (): void => {
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  // Click on tray icon shows/hides the window
  tray.on('click', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide()
    } else {
      mainWindow.show()
      mainWindow.focus()
    }
  })
}

/**
 * Create a simple fallback icon when no icon file is available.
 */
function createFallbackIcon(): NativeImage {
  // Create a simple 32x32 purple circle as fallback
  const size = 32
  const canvas = Buffer.alloc(size * size * 4) // RGBA

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4
      const cx = size / 2
      const cy = size / 2
      const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)

      if (dist < size / 2 - 1) {
        // Purple fill
        canvas[idx] = 108 // R
        canvas[idx + 1] = 92 // G
        canvas[idx + 2] = 231 // B
        canvas[idx + 3] = 255 // A
      } else {
        // Transparent
        canvas[idx] = 0
        canvas[idx + 1] = 0
        canvas[idx + 2] = 0
        canvas[idx + 3] = 0
      }
    }
  }

  return nativeImage.createFromBuffer(canvas, { width: size, height: size })
}
