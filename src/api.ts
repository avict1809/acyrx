import type { Message, Project } from './types'

const API_BASE = 'http://localhost:8000'

export async function streamClaude(
  messages: Message[],
  onChunk: (text: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const response = await fetch(`${API_BASE}/api/v1/builder/claude/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    }),
    signal,
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  if (!response.body) {
    throw new Error('No response body')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const chunk = decoder.decode(value, { stream: true })
    const lines = chunk.split('\n').filter((line) => line.trim())

    for (const line of lines) {
      try {
        const parsed = JSON.parse(line)
        if (parsed.text) {
          onChunk(parsed.text)
        } else if (parsed.content) {
          onChunk(parsed.content)
        } else if (typeof parsed === 'string') {
          onChunk(parsed)
        }
      } catch {
        // Plain text chunk
        if (line) onChunk(line)
      }
    }
  }
}

export async function createProject(
  name: string,
  _token?: string
): Promise<Project> {
  // Stub — returns a mock project until Supabase is wired up
  const project: Project = {
    id: `project_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name,
    description: '',
    type: 'iOS App',
    createdAt: new Date(),
    updatedAt: new Date(),
    archived: false,
    color: '#33B93E',
  }
  return project
}

export async function loadProjects(_token?: string): Promise<Project[]> {
  // Stub — returns empty array until Supabase is wired up
  return []
}
