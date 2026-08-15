/**
 * useClickThrough Hook
 *
 * Manages click-through behavior for the transparent window.
 * When enabled, clicks pass through transparent areas to windows beneath.
 */
import { useCallback } from 'react'
import { useSettingsStore } from '@/store/settingsStore'
import { isElectron } from '@/utils/platform'

/**
 * Toggle click-through mode on the Electron window.
 */
export function useClickThrough(): {
  isClickThrough: boolean
  toggleClickThrough: () => void
  setClickThrough: (enabled: boolean) => void
} {
  const clickThroughWhenIdle = useSettingsStore((s) => s.clickThroughWhenIdle)
  const updateSetting = useSettingsStore((s) => s.updateSetting)

  const setClickThrough = useCallback(
    async (enabled: boolean): Promise<void> => {
      if (!isElectron()) return

      try {
        await window.wolfy.setClickThrough(enabled)
        await updateSetting('clickThroughWhenIdle', enabled)
      } catch (error) {
        console.error('Failed to set click-through:', error)
      }
    },
    [updateSetting]
  )

  const toggleClickThrough = useCallback((): void => {
    setClickThrough(!clickThroughWhenIdle)
  }, [clickThroughWhenIdle, setClickThrough])

  return {
    isClickThrough: clickThroughWhenIdle,
    toggleClickThrough,
    setClickThrough
  }
}
