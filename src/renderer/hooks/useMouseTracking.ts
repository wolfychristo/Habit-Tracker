/**
 * useMouseTracking Hook
 *
 * Tracks the mouse position relative to the robot's center,
 * producing normalized offset values (-1 to 1) for eye tracking.
 */
import { useState, useEffect, useCallback, useRef } from 'react'
import { clamp } from '@/utils/platform'

interface MouseOffset {
  /** Horizontal offset, -1 (left) to 1 (right) */
  x: number
  /** Vertical offset, -1 (top) to 1 (bottom) */
  y: number
  /** Distance from center, 0 to 1 */
  distance: number
}

interface UseMouseTrackingOptions {
  /** Whether tracking is enabled */
  enabled?: boolean
  /** Smoothing factor (0 = instant, 1 = maximum smoothing) */
  smoothing?: number
  /** Maximum tracking radius in pixels */
  maxRadius?: number
}

/**
 * Track mouse position and return normalized offsets for eye animation.
 * @param robotRef - Ref to the robot's root element for center calculation
 */
export function useMouseTracking(
  robotRef: React.RefObject<HTMLElement | SVGElement | null>,
  options: UseMouseTrackingOptions = {}
): MouseOffset {
  const { enabled = true, smoothing = 0.15, maxRadius = 400 } = options
  const [offset, setOffset] = useState<MouseOffset>({ x: 0, y: 0, distance: 0 })
  const targetRef = useRef<MouseOffset>({ x: 0, y: 0, distance: 0 })
  const frameRef = useRef<number>(0)

  const updateOffset = useCallback(
    (mouseX: number, mouseY: number): void => {
      if (!robotRef.current) return

      const rect = robotRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = mouseX - centerX
      const deltaY = mouseY - centerY
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

      // Normalize to -1..1 range based on maxRadius
      const normalizedDistance = clamp(distance / maxRadius, 0, 1)

      targetRef.current = {
        x: clamp(deltaX / maxRadius, -1, 1),
        y: clamp(deltaY / maxRadius, -1, 1),
        distance: normalizedDistance
      }
    },
    [robotRef, maxRadius]
  )

  // Smooth animation loop
  useEffect(() => {
    if (!enabled) {
      setOffset({ x: 0, y: 0, distance: 0 })
      return
    }

    let animating = true

    function animate(): void {
      if (!animating) return

      setOffset((prev) => ({
        x: prev.x + (targetRef.current.x - prev.x) * (1 - smoothing),
        y: prev.y + (targetRef.current.y - prev.y) * (1 - smoothing),
        distance:
          prev.distance + (targetRef.current.distance - prev.distance) * (1 - smoothing)
      }))

      frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)

    return (): void => {
      animating = false
      cancelAnimationFrame(frameRef.current)
    }
  }, [enabled, smoothing])

  // Listen to mouse moves
  useEffect(() => {
    if (!enabled) return

    function handleMouseMove(e: MouseEvent): void {
      updateOffset(e.clientX, e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return (): void => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [enabled, updateOffset])

  return offset
}
