export interface Project {
  id: string
  name: string
  description: string
  type: 'iOS App' | 'macOS App' | 'Web App'
  createdAt: Date
  updatedAt: Date
  archived: boolean
  color: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt: Date
}

export interface ChatSession {
  id: string
  projectId: string
  messages: Message[]
}

export type Page = 'login' | 'home' | 'builder'

export interface AppState {
  page: Page
  currentProject: Project | null
  isAuthenticated: boolean
}
