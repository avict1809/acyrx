import React, { useState } from 'react'
import type { Project, Page } from './types'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import BuilderPage from './pages/BuilderPage'

// Set to false when real Supabase auth is wired up
const DEV_MOCK_AUTH = true

export default function App() {
  const [page, setPage] = useState<Page>(DEV_MOCK_AUTH ? 'home' : 'login')
  const [currentProject, setCurrentProject] = useState<Project | null>(null)

  const handleLogin = () => {
    setPage('home')
  }

  const handleStartProject = (project: Project) => {
    setCurrentProject(project)
    setPage('builder')
  }

  const handleBackToHome = () => {
    setCurrentProject(null)
    setPage('home')
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Drag region — invisible strip at top so the window can be moved */}
      <div style={{
        height: 28,
        flexShrink: 0,
        // @ts-ignore
        WebkitAppRegion: 'drag',
        background: 'transparent',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', height: '100%' }}>
        {page === 'login' && (
          <LoginPage onLogin={handleLogin} />
        )}
        {page === 'home' && (
          <HomePage onStartProject={handleStartProject} />
        )}
        {page === 'builder' && currentProject && (
          <BuilderPage project={currentProject} onBack={handleBackToHome} />
        )}
      </div>
    </div>
  )
}
