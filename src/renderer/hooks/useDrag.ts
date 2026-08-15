/**
 * useDrag Hook
 *
 * Implements manual JavaScript-based window dragging via IPC.
 * This approach avoids conflicts between `-webkit-app-region: drag`
 * and `setIgnoreMouseEvents` click-through behavior.
 */
import { useState, useCallback, useEffect, useRef } from 'react'
import { isElectron } from '@/utils/platform'

interface DragState {
  isDragging: boolean
}

/**
 * Enable drag-to-move on the Electron window.
 * Attach onMouseDown to the draggable element.
 */
export function useDrag(): DragState & {
  onMouseDown: (e: React.MouseEvent) => void
} {
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef<{ x: number; y: number } | null>(null)

  const onMouseDown = useCallback((e: React.MouseEvent): void => {
    // Only left mouse button
    if (e.button !== 0) return

    // Don't drag if clicking on interactive elements
    const target = e.target as HTMLElement
    if (target.closest('button, input, select, [data-no-drag]')) return

    e.preventDefault()
    dragStartRef.current = { x: e.screenX, y: e.screenY }
    setIsDragging(true)
  }, [])

  useEffect(() => {
    if (!isDragging) return

    function handleMouseMove(e: MouseEvent): void {
      if (!dragStartRef.current || !isElectron()) return

      const deltaX = e.screenX - dragStartRef.current.x
      const deltaY = e.screenY - dragStartRef.current.y

      dragStartRef.current = { x: e.screenX, y: e.screenY }

      // Move the window via IPC
      window.wolfy.dragWindow(deltaX, deltaY)
    }

    function handleMouseUp(): void {
      dragStartRef.current = null
      setIsDragging(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return (): void => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  return { isDragging, onMouseDown }
}
