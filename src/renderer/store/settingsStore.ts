/**
 * Settings Store
 *
 * Zustand store for user settings with persistence via Electron IPC.
 * Settings are stored in electron-store on the main process side.
 */
import { create } from 'zustand'
import { WolfySettings, DEFAULT_SETTINGS, ROBOT_SIZE_MAP } from '@/types/settings'
import { isElectron } from '@/utils/platform'

interface SettingsStore extends WolfySettings {
  /** Whether settings have been loaded from disk */
  isLoaded: boolean
  /** Load settings from the main process */
  loadSettings: () => Promise<void>
  /** Update a single setting */
  updateSetting: <K extends keyof WolfySettings>(key: K, value: WolfySettings[K]) => Promise<void>
  /** Reset all settings to defaults */
  resetToDefaults: () => Promise<void>
  /** Get pixel dimensions for the current robot size */
  getRobotDimensions: () => { width: number; height: number }
}

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  ...DEFAULT_SETTINGS,
  isLoaded: false,

  loadSettings: async (): Promise<void> => {
    if (!isElectron()) {
      set({ isLoaded: true })
      return
    }

    try {
      const settings = await window.wolfy.getSettings()
      set({
        ...(settings as Partial<WolfySettings>),
        isLoaded: true
      })
    } catch (error) {
      console.error('Failed to load settings:', error)
      set({ isLoaded: true })
    }
  },

  updateSetting: async <K extends keyof WolfySettings>(
    key: K,
    value: WolfySettings[K]
  ): Promise<void> => {
    // Update local state immediately
    set({ [key]: value } as Partial<WolfySettings>)

    // Persist to main process
    if (isElectron()) {
      try {
        await window.wolfy.setSetting(key, value)

        // Handle side effects
        if (key === 'alwaysOnTop') {
          await window.wolfy.setAlwaysOnTop(value as boolean)
        }
        if (key === 'startOnBoot') {
          await window.wolfy.setAutoLaunch(value as boolean)
        }
        if (key === 'robotSize') {
          const dims = ROBOT_SIZE_MAP[value as WolfySettings['robotSize']]
          await window.wolfy.setWindowSize(dims.width, dims.height)
        }
      } catch (error) {
        console.error(`Failed to persist setting ${key}:`, error)
      }
    }
  },

  resetToDefaults: async (): Promise<void> => {
    set({ ...DEFAULT_SETTINGS })

    if (isElectron()) {
      try {
        await window.wolfy.resetSettings()
      } catch (error) {
        console.error('Failed to reset settings:', error)
      }
    }
  },

  getRobotDimensions: (): { width: number; height: number } => {
    return ROBOT_SIZE_MAP[get().robotSize]
  }
}))
