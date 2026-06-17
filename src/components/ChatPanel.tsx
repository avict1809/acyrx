import React, { useState, useRef, useEffect, useCallback } from 'react'
import type { Message, Project } from '../types'
import { colors, radius } from '../theme'
import { streamClaude } from '../api'

interface ChatPanelProps {
  project: Project
  onBack: () => void
}

export default function ChatPanel({ project, onBack }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hi! I'm ready to help you build "${project.name}". Describe what you'd like to create and I'll generate the code for you.`,
      createdAt: new Date(),
    },
  ])
  const [inputText, setInputText] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [backHovered, setBackHovered] = useState(false)
  const [sendHovered, setSendHovered] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const adjustTextarea = () => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 120) + 'px'
  }

  const sendMessage = useCallback(async () => {
    const text = inputText.trim()
    if (!text || isStreaming) return

    const userMsg: Message = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: text,
      createdAt: new Date(),
    }

    const assistantMsg: Message = {
      id: `msg_${Date.now() + 1}`,
      role: 'assistant',
      content: '',
      createdAt: new Date(),
    }

    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setInputText('')
    setIsStreaming(true)

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const allMessages = [...messages, userMsg]
      await streamClaude(
        allMessages,
        (chunk) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id
                ? { ...m, content: m.content + chunk }
                : m
            )
          )
        },
        controller.signal
      )
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id
              ? {
                  ...m,
                  content: "I couldn't connect to the backend. Make sure the server is running at http://localhost:8000.",
                }
              : m
          )
        )
      }
    } finally {
      setIsStreaming(false)
      abortRef.current = null
    }
  }, [inputText, isStreaming, messages])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const hasText = inputText.trim().length > 0

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRight: `1px solid ${colors.border}`,
        background: colors.bgApp,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px',
          borderBottom: `1px solid ${colors.border}`,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
        }}
      >
        <button
          onClick={onBack}
          onMouseEnter={() => setBackHovered(true)}
          onMouseLeave={() => setBackHovered(false)}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            background: backHovered ? colors.bgSurface : 'transparent',
            border: `1px solid ${backHovered ? colors.borderLight : 'transparent'}`,
            color: colors.textSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            flexShrink: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: colors.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {project.name}
          </div>
          <div style={{ fontSize: '11px', color: colors.textTertiary }}>
            {project.type}
          </div>
        </div>
        {isStreaming && (
          <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  background: colors.accent,
                  animation: `pulse 1.2s ${i * 0.2}s ease-in-out infinite`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
              gap: '10px',
              alignItems: 'flex-start',
            }}
          >
            {msg.role === 'assistant' && (
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: colors.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '2px',
                }}
              >
                <svg width="12" height="9" viewBox="0 0 80 60" fill="none">
                  <path d="M28 8L8 30L28 52" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M52 8L72 30L52 52" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
            <div
              style={{
                maxWidth: '85%',
                padding: '10px 13px',
                borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '4px 12px 12px 12px',
                background: msg.role === 'user' ? colors.accent : colors.bgSurface,
                border: msg.role === 'user' ? 'none' : `1px solid ${colors.border}`,
                fontSize: '13px',
                lineHeight: '1.6',
                color: colors.textPrimary,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {msg.content || (
                <span style={{ color: colors.textTertiary }}>
                  <span style={{ animation: 'blink 1s step-end infinite' }}>▍</span>
                </span>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div
        style={{
          padding: '12px',
          borderTop: `1px solid ${colors.border}`,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            background: colors.bgSurface,
            border: `1px solid ${colors.borderLight}`,
            borderRadius: radius.md,
            overflow: 'hidden',
          }}
        >
          <textarea
            ref={textareaRef}
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value)
              adjustTextarea()
            }}
            onKeyDown={handleKeyDown}
            placeholder="Continue the conversation..."
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: colors.textPrimary,
              fontSize: '13px',
              lineHeight: '1.5',
              padding: '10px 12px 6px',
              resize: 'none',
              minHeight: '38px',
              maxHeight: '120px',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              padding: '6px 10px',
            }}
          >
            <button
              onClick={sendMessage}
              onMouseEnter={() => setSendHovered(true)}
              onMouseLeave={() => setSendHovered(false)}
              disabled={!hasText || isStreaming}
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: hasText && !isStreaming
                  ? (sendHovered ? colors.accentHover : colors.accent)
                  : 'rgba(255,255,255,0.08)',
                border: 'none',
                color: hasText && !isStreaming ? 'white' : colors.textTertiary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: hasText && !isStreaming ? 'pointer' : 'default',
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
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
