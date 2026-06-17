import React, { useState } from 'react'
import type { Project } from '../types'
import { colors, radius } from '../theme'
import Logo from './Logo'

type Tab = 'Design' | 'Code' | 'Preview' | 'Deploy'
const TABS: Tab[] = ['Design', 'Code', 'Preview', 'Deploy']

interface PreviewPanelProps {
  project: Project
}

export default function PreviewPanel({ project }: PreviewPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Design')

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: colors.bgApp,
      }}
    >
      {/* Tab bar */}
      <div
        style={{
          borderBottom: `1px solid ${colors.border}`,
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          flexShrink: 0,
          height: '48px',
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 14px',
                borderRadius: radius.sm,
                background: isActive ? colors.bgSurface : 'transparent',
                border: `1px solid ${isActive ? colors.borderLight : 'transparent'}`,
                color: isActive ? colors.textPrimary : colors.textSecondary,
                fontSize: '13px',
                fontWeight: isActive ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {tab}
            </button>
          )
        })}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {activeTab === 'Design' && <DesignTab project={project} />}
        {activeTab === 'Code' && <CodeTab />}
        {activeTab === 'Preview' && <PreviewTab project={project} />}
        {activeTab === 'Deploy' && <DeployTab />}
      </div>
    </div>
  )
}

function DesignTab({ project }: { project: Project }) {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `radial-gradient(ellipse at 50% 50%, rgba(51,185,62,0.04) 0%, transparent 70%)`,
      }}
    >
      {/* Phone frame mockup */}
      <div
        style={{
          width: '280px',
          height: '560px',
          border: `2px solid rgba(255,255,255,0.12)`,
          borderRadius: '40px',
          background: '#0a0a0a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          position: 'relative',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Dynamic island */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            width: '90px',
            height: '28px',
            background: '#000',
            borderRadius: '14px',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        />
        <Logo size={48} color="rgba(255,255,255,0.2)" />
        <div style={{ textAlign: 'center', padding: '0 24px' }}>
          <div style={{ fontSize: '16px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: '6px' }}>
            {project.name}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', lineHeight: 1.5 }}>
            Start chatting to generate your app design
          </div>
        </div>
        {/* Bottom indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            width: '100px',
            height: '4px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '2px',
          }}
        />
      </div>
    </div>
  )
}

function CodeTab() {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
      <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.25)' }}>
        Generated code will appear here
      </div>
    </div>
  )
}

function PreviewTab({ project }: { project: Project }) {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
      </svg>
      <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.25)' }}>
        Live preview for {project.name} will run here
      </div>
    </div>
  )
}

function DeployTab() {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
      </svg>
      <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.25)' }}>
        Deployment options coming soon
      </div>
    </div>
  )
}
