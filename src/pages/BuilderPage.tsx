import React, { useState, useRef, useCallback } from 'react'
import type { Project } from '../types'
import { colors } from '../theme'
import ChatPanel from '../components/ChatPanel'
import PreviewPanel from '../components/PreviewPanel'

interface BuilderPageProps {
  project: Project
  onBack: () => void
}

export default function BuilderPage({ project, onBack }: BuilderPageProps) {
  const [panelWidth, setPanelWidth] = useState(400)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const startWidth = useRef(0)

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDragging.current = true
    startX.current = e.clientX
    startWidth.current = panelWidth
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return
      const delta = e.clientX - startX.current
      const newWidth = Math.min(500, Math.max(320, startWidth.current + delta))
      setPanelWidth(newWidth)
    }

    const handleMouseUp = () => {
      isDragging.current = false
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }, [panelWidth])

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: colors.bgApp,
        overflow: 'hidden',
      }}
    >
      {/* Left: Chat panel */}
      <div style={{ width: `${panelWidth}px`, flexShrink: 0, overflow: 'hidden' }}>
        <ChatPanel project={project} onBack={onBack} />
      </div>

      {/* Resize handle */}
      <div
        onMouseDown={handleMouseDown}
        style={{
          width: '4px',
          flexShrink: 0,
          background: 'transparent',
          cursor: 'col-resize',
          position: 'relative',
          transition: 'background 0.15s ease',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.background = colors.accent
        }}
        onMouseLeave={(e) => {
          if (!isDragging.current) {
            (e.currentTarget as HTMLDivElement).style.background = 'transparent'
          }
        }}
      />

      {/* Right: Preview panel */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <PreviewPanel project={project} />
      </div>
    </div>
  )
}
