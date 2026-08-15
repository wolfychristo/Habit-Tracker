/**
 * SettingsWindow — Modal settings panel
 *
 * Full settings interface with toggles, sliders, and dropdowns
 * for all configurable options.
 */
import { motion, AnimatePresence } from 'framer-motion'
import { useSettingsStore } from '@/store/settingsStore'
import { useVoice } from '@/hooks/useVoice'
import type { WolfySettings } from '@/types/settings'

interface SettingsWindowProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsWindow({ isOpen, onClose }: SettingsWindowProps): React.JSX.Element {
  const settings = useSettingsStore()
  const { isAvailable: voiceAvailable } = useVoice()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Settings panel */}
          <motion.div
            className="fixed inset-4 z-[201] flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div
              className="pointer-events-auto bg-wolfy-surface rounded-2xl shadow-2xl 
                        border border-white/10 w-[280px] max-h-[380px] overflow-y-auto"
              data-no-drag
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <h2 className="text-white font-semibold text-base">⚙️ Settings</h2>
                <button
                  onClick={onClose}
                  className="w-7 h-7 flex items-center justify-center rounded-lg 
                           hover:bg-white/10 text-wolfy-text-muted hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Settings list */}
              <div className="px-4 py-3 space-y-4">
                {/* Voice */}
                <ToggleSetting
                  label="Voice Recognition"
                  description={voiceAvailable ? 'Say "Hey Wolfy" to wake' : 'Not available in this browser'}
                  value={settings.voiceEnabled}
                  onChange={(v): Promise<void> => settings.updateSetting('voiceEnabled', v)}
                  disabled={!voiceAvailable}
                />

                {/* Always on top */}
                <ToggleSetting
                  label="Always on Top"
                  description="Stay above other windows"
                  value={settings.alwaysOnTop}
                  onChange={(v): Promise<void> => settings.updateSetting('alwaysOnTop', v)}
                />

                {/* Start on boot */}
                <ToggleSetting
                  label="Start on Boot"
                  description="Launch when system starts"
                  value={settings.startOnBoot}
                  onChange={(v): Promise<void> => settings.updateSetting('startOnBoot', v)}
                />

                {/* Click through */}
                <ToggleSetting
                  label="Click Through"
                  description="Clicks pass through when idle"
                  value={settings.clickThroughWhenIdle}
                  onChange={(v): Promise<void> => settings.updateSetting('clickThroughWhenIdle', v)}
                />

                {/* Divider */}
                <div className="h-px bg-white/10" />

                {/* Animation speed */}
                <SliderSetting
                  label="Animation Speed"
                  value={settings.animationSpeed}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  displayValue={`${settings.animationSpeed.toFixed(1)}x`}
                  onChange={(v): Promise<void> => settings.updateSetting('animationSpeed', v)}
                />

                {/* Opacity */}
                <SliderSetting
                  label="Opacity"
                  value={settings.opacity}
                  min={0.3}
                  max={1.0}
                  step={0.05}
                  displayValue={`${Math.round(settings.opacity * 100)}%`}
                  onChange={(v): Promise<void> => settings.updateSetting('opacity', v)}
                />

                {/* Robot size */}
                <SelectSetting
                  label="Robot Size"
                  value={settings.robotSize}
                  options={[
                    { value: 'small', label: 'Small' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'large', label: 'Large' }
                  ]}
                  onChange={(v): Promise<void> =>
                    settings.updateSetting('robotSize', v as WolfySettings['robotSize'])
                  }
                />

                {/* Theme */}
                <SelectSetting
                  label="Theme"
                  value={settings.theme}
                  options={[
                    { value: 'dark', label: 'Dark' },
                    { value: 'light', label: 'Light' },
                    { value: 'auto', label: 'Auto' }
                  ]}
                  onChange={(v): Promise<void> =>
                    settings.updateSetting('theme', v as WolfySettings['theme'])
                  }
                />

                {/* Microphone status */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-wolfy-text font-medium">Microphone</p>
                    <p className="text-xs text-wolfy-text-muted">
                      {settings.micPermission === 'granted'
                        ? '✅ Granted'
                        : settings.micPermission === 'denied'
                          ? '❌ Denied'
                          : '⏳ Not requested'}
                    </p>
                  </div>
                  {settings.micPermission !== 'granted' && (
                    <button
                      className="text-xs bg-wolfy-primary/20 text-wolfy-primary px-3 py-1 
                               rounded-lg hover:bg-wolfy-primary/30 transition-colors"
                      onClick={async (): Promise<void> => {
                        try {
                          await navigator.mediaDevices.getUserMedia({ audio: true })
                          await settings.updateSetting('micPermission', 'granted')
                        } catch {
                          await settings.updateSetting('micPermission', 'denied')
                        }
                      }}
                    >
                      Request
                    </button>
                  )}
                </div>

                {/* Divider */}
                <div className="h-px bg-white/10" />

                {/* Reset */}
                <button
                  className="w-full text-sm text-wolfy-danger py-2 rounded-lg 
                           hover:bg-wolfy-danger/10 transition-colors"
                  onClick={settings.resetToDefaults}
                >
                  Reset to Defaults
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ---- Reusable Setting Components ----

function ToggleSetting({
  label,
  description,
  value,
  onChange,
  disabled = false
}: {
  label: string
  description?: string
  value: boolean
  onChange: (value: boolean) => void
  disabled?: boolean
}): React.JSX.Element {
  return (
    <div className={`flex items-center justify-between ${disabled ? 'opacity-50' : ''}`}>
      <div>
        <p className="text-sm text-wolfy-text font-medium">{label}</p>
        {description && <p className="text-xs text-wolfy-text-muted">{description}</p>}
      </div>
      <button
        className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
          value ? 'bg-wolfy-primary' : 'bg-gray-600'
        }`}
        onClick={(): void => {
          if (!disabled) onChange(!value)
        }}
        disabled={disabled}
      >
        <motion.div
          className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow"
          animate={{ left: value ? '22px' : '2px' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  )
}

function SliderSetting({
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  displayValue: string
  onChange: (value: number) => void
}): React.JSX.Element {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm text-wolfy-text font-medium">{label}</p>
        <span className="text-xs text-wolfy-primary font-mono">{displayValue}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e): void => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer
                 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 
                 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:bg-wolfy-primary 
                 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md
                 [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:transition-transform"
      />
    </div>
  )
}

function SelectSetting({
  label,
  value,
  options,
  onChange
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}): React.JSX.Element {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-wolfy-text font-medium">{label}</p>
      <select
        value={value}
        onChange={(e): void => onChange(e.target.value)}
        className="bg-wolfy-surface-light text-wolfy-text text-xs px-2 py-1 rounded-lg 
                 border border-white/10 outline-none focus:border-wolfy-primary/50"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
