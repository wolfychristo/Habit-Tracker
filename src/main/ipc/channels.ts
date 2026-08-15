/**
 * IPC channel name constants shared between main and renderer processes.
 * Using a const enum pattern for type safety and auto-completion.
 */
export const IPC_CHANNELS = {
  // Window management
  WINDOW_DRAG_START: 'window:drag-start',
  WINDOW_DRAG_MOVE: 'window:drag-move',
  WINDOW_SET_CLICK_THROUGH: 'window:set-click-through',
  WINDOW_SET_ALWAYS_ON_TOP: 'window:set-always-on-top',
  WINDOW_SET_SIZE: 'window:set-size',
  WINDOW_GET_POSITION: 'window:get-position',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',
  SETTINGS_RESET: 'settings:reset',

  // App lifecycle
  APP_QUIT: 'app:quit',
  APP_SET_AUTO_LAUNCH: 'app:set-auto-launch',
  APP_GET_VERSION: 'app:get-version',

  // Tray
  TRAY_SHOW_WINDOW: 'tray:show-window',
  TRAY_HIDE_WINDOW: 'tray:hide-window',

  // Settings window
  SETTINGS_WINDOW_OPEN: 'settings-window:open',
  SETTINGS_WINDOW_CLOSE: 'settings-window:close'
} as const

export type IpcChannel = (typeof IPC_CHANNELS)[keyof typeof IPC_CHANNELS]
