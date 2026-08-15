/** Platform detection utilities */

/** Whether we're running on macOS */
export const isMac = (): boolean => {
  return navigator.platform.toLowerCase().includes('mac')
}

/** Whether we're running on Windows */
export const isWindows = (): boolean => {
  return navigator.platform.toLowerCase().includes('win')
}

/** Whether the wolfy API bridge is available (running in Electron) */
export const isElectron = (): boolean => {
  return typeof window !== 'undefined' && !!window.wolfy
}

/** Clamp a value between min and max */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max)
}

/** Generate a random number between min and max */
export const randomBetween = (min: number, max: number): number => {
  return Math.random() * (max - min) + min
}

/** Pick a random item from an array */
export const randomPick = <T>(items: T[]): T => {
  return items[Math.floor(Math.random() * items.length)]
}

/** Delay utility for async/await */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
