import React, { useState, useRef, useEffect, useCallback } from 'react'
import type { Project } from '../types'
import { colors, radius } from '../theme'
import Logo from '../components/Logo'
import SuggestionChips from '../components/SuggestionChips'
import ProjectCard from '../components/ProjectCard'
import { createProject } from '../api'

type ProjectTab = 'recent' | 'archived'

interface HomePageProps {
  onStartProject: (project: Project) => void
}

export default function HomePage({ onStartProject }: HomePageProps) {
  const [promptText, setPromptText] = useState('')
  const [projects, setProjects] = useState<Project[]>([])
  const [activeTab, setActiveTab] = useState<ProjectTab>('recent')
  const [isCreating, setIsCreating] = useState(false)
  const [sendHovered, setSendHovered] = useState(false)
  const [attachHovered, setAttachHovered] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const hasText = promptText.trim().length > 0

  const adjustTextarea = () => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'
  }

  const handleSend = useCallback(async () => {
    const text = promptText.trim()
    if (!text || isCreating) return

    setIsCreating(true)
    try {
      // Extract a short project name from the prompt
      const words = text.split(' ').slice(0, 5).join(' ')
      const name = words.charAt(0).toUpperCase() + words.slice(1)
      const project = await createProject(name)
      setProjects((prev) => [project, ...prev])
      setPromptText('')
      if (textareaRef.current) textareaRef.current.style.height = 'auto'
      onStartProject(project)
    } finally {
      setIsCreating(false)
    }
  }, [promptText, isCreating, onStartProject])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleChipSelect = (idea: string) => {
    setPromptText(idea)
    textareaRef.current?.focus()
    setTimeout(adjustTextarea, 0)
  }

  const handleArchive = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, archived: !p.archived } : p))
    )
  }

  const recentProjects = projects.filter((p) => !p.archived)
  const archivedProjects = projects.filter((p) => p.archived)
  const displayedProjects = activeTab === 'recent' ? recentProjects : archivedProjects

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: colors.bgApp,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '700px',
          padding: '0 24px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Top spacer */}
        <div style={{ height: '40px', flexShrink: 0 }} />

        {/* Logo */}
        <Logo size={84} color={colors.textPrimary} />

        {/* Headline */}
        <div
          style={{
            fontSize: '22px',
            fontWeight: 600,
            color: colors.textPrimary,
            marginTop: '20px',
            marginBottom: '28px',
            letterSpacing: '-0.3px',
          }}
        >
          What would you like to build?
        </div>

        {/* Prompt input */}
        <div
          style={{
            width: '100%',
            maxWidth: '500px',
            background: colors.bgSurface,
            border: `1px solid rgba(255,255,255,0.1)`,
            borderRadius: radius.sm,
            overflow: 'hidden',
          }}
        >
          <textarea
            ref={textareaRef}
            value={promptText}
            onChange={(e) => {
              setPromptText(e.target.value)
              adjustTextarea()
            }}
            onKeyDown={handleKeyDown}
            placeholder="Describe your app idea..."
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: colors.textPrimary,
              fontSize: '13px',
              lineHeight: '1.6',
              padding: '14px 14px 8px',
              resize: 'none',
              minHeight: '52px',
              maxHeight: '160px',
              caretColor: colors.accent,
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 10px',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '11px', color: colors.textTertiary, flex: 1 }}>
              iOS App
            </span>
            <button
              onMouseEnter={() => setAttachHovered(true)}
              onMouseLeave={() => setAttachHovered(false)}
              style={{
                padding: '4px 10px',
                borderRadius: '20px',
                background: attachHovered ? colors.bgElevated : 'transparent',
                border: `1px solid ${attachHovered ? colors.borderLight : colors.border}`,
                color: colors.textSecondary,
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
              </svg>
              Attach
            </button>
            <button
              onClick={handleSend}
              onMouseEnter={() => setSendHovered(true)}
              onMouseLeave={() => setSendHovered(false)}
              disabled={!hasText || isCreating}
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: hasText && !isCreating
                  ? (sendHovered ? colors.accentHover : colors.accent)
                  : 'rgba(255,255,255,0.08)',
                border: 'none',
                color: hasText && !isCreating ? 'white' : colors.textTertiary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: hasText && !isCreating ? 'pointer' : 'default',
                transition: 'all 0.15s ease',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Suggestion chips */}
        <div style={{ marginTop: '16px' }}>
          <SuggestionChips onSelect={handleChipSelect} />
        </div>

        {/* Projects section */}
        <div
          style={{
            width: '100%',
            marginTop: '48px',
          }}
        >
          {/* Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '4px',
              marginBottom: '16px',
            }}
          >
            <button
              onClick={() => setActiveTab('recent')}
              style={{
                padding: '6px 14px',
                borderRadius: radius.sm,
                background: activeTab === 'recent' ? colors.bgSurface : 'transparent',
                border: `1px solid ${activeTab === 'recent' ? colors.borderLight : 'transparent'}`,
                color: activeTab === 'recent' ? colors.textPrimary : colors.textSecondary,
                fontSize: '13px',
                fontWeight: activeTab === 'recent' ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              Recent Projects ({recentProjects.length})
            </button>
            <button
              onClick={() => setActiveTab('archived')}
              style={{
                padding: '6px 14px',
                borderRadius: radius.sm,
                background: activeTab === 'archived' ? colors.bgSurface : 'transparent',
                border: `1px solid ${activeTab === 'archived' ? colors.borderLight : 'transparent'}`,
                color: activeTab === 'archived' ? colors.textPrimary : colors.textSecondary,
                fontSize: '13px',
                fontWeight: activeTab === 'archived' ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              Archived ({archivedProjects.length})
            </button>
          </div>

          {/* Projects grid or empty state */}
          {displayedProjects.length === 0 ? (
            <div
              style={{
                background: colors.bgSurface,
                border: `1px solid ${colors.border}`,
                borderRadius: radius.lg,
                padding: '40px 24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '13px', color: colors.textTertiary }}>
                {activeTab === 'recent'
                  ? 'No recent projects yet.'
                  : 'No archived projects.'}
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
              }}
            >
              {displayedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onArchive={handleArchive}
                  onClick={onStartProject}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
