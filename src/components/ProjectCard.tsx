import React, { useState } from 'react'
import type { Project } from '../types'
import { colors, radius } from '../theme'

const GRADIENTS = [
  'linear-gradient(135deg, #1a2a1a 0%, #0d1a0d 100%)',
  'linear-gradient(135deg, #1a1a2a 0%, #0d0d1a 100%)',
  'linear-gradient(135deg, #2a1a1a 0%, #1a0d0d 100%)',
  'linear-gradient(135deg, #1a2520 0%, #0d1510 100%)',
  'linear-gradient(135deg, #1f1a2a 0%, #120d1a 100%)',
]

function getGradient(id: string): string {
  const index = id.charCodeAt(id.length - 1) % GRADIENTS.length
  return GRADIENTS[index]
}

interface ProjectCardProps {
  project: Project
  onArchive: (id: string) => void
  onClick: (project: Project) => void
}

export default function ProjectCard({ project, onArchive, onClick }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false)
  const [archiveHovered, setArchiveHovered] = useState(false)

  return (
    <div
      onClick={() => onClick(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setArchiveHovered(false)
      }}
      style={{
        background: colors.bgSurface,
        border: `1px solid ${hovered ? colors.borderLight : colors.border}`,
        borderRadius: radius.lg,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        transform: hovered ? 'translateY(-1px)' : 'none',
        position: 'relative',
      }}
    >
      {/* Gradient preview area */}
      <div
        style={{
          height: '180px',
          background: getGradient(project.id),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* iPhone frame mockup */}
        <div
          style={{
            width: '80px',
            height: '140px',
            border: `2px solid rgba(255,255,255,0.15)`,
            borderRadius: '14px',
            background: 'rgba(0,0,0,0.4)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Notch */}
          <div
            style={{
              position: 'absolute',
              top: '48px',
              width: '28px',
              height: '4px',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '2px',
            }}
          />
          {/* Logo in phone */}
          <svg width="22" height="16" viewBox="0 0 80 60" fill="none">
            <path d="M28 8L8 30L28 52" stroke="rgba(255,255,255,0.4)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M52 8L72 30L52 52" stroke="rgba(255,255,255,0.4)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: '7px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', padding: '0 6px', lineHeight: '1.3' }}>
            {project.name}
          </span>
        </div>

        {/* Archive button — appears on hover */}
        {hovered && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onArchive(project.id)
            }}
            onMouseEnter={() => setArchiveHovered(true)}
            onMouseLeave={() => setArchiveHovered(false)}
            title="Archive project"
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: archiveHovered ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.5)',
              border: `1px solid rgba(255,255,255,0.12)`,
              color: 'rgba(255,255,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.15s ease',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="21 8 21 21 3 21 3 8"></polyline>
              <rect x="1" y="3" width="22" height="5"></rect>
              <line x1="10" y1="12" x2="14" y2="12"></line>
            </svg>
          </button>
        )}
      </div>

      {/* Label bar */}
      <div
        style={{
          padding: '12px 14px',
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <div style={{ fontSize: '13px', fontWeight: 500, color: colors.textPrimary, marginBottom: '2px' }}>
          {project.name}
        </div>
        <div style={{ fontSize: '11px', color: colors.textTertiary }}>
          {project.type}
        </div>
      </div>
    </div>
  )
}
