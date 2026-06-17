import React, { useState, useCallback } from 'react'
import { colors, radius } from '../theme'

const ALL_IDEAS = [
  'Pomodoro timer app',
  'Habit tracker with streaks',
  'Expense splitter for groups',
  'Cocktail recipe book',
  'Flashcard study app',
  'Workout log & planner',
  'Budget tracker',
  'Recipe meal planner',
  'Language learning app',
  'Journal with mood tracking',
  'Task manager with Kanban',
  'Sleep tracker',
  'Water intake reminder',
  'Book reading tracker',
  'Plant care reminder',
  'Password manager',
  'Grocery list app',
  'Movie & TV watchlist',
  'Podcast notes app',
  'Travel packing checklist',
  'Meditation timer',
  'Calorie counter',
  'Savings goal tracker',
  'Time zone converter',
  'Code snippet manager',
  'Meeting notes organizer',
  'Daily standup logger',
  'Side project tracker',
  'Client invoice generator',
  'Freelance time tracker',
  'Music practice log',
  'Running route tracker',
  'Habit streak calendar',
  'Focus music player',
  'API request tester',
]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

interface SuggestionChipsProps {
  onSelect: (idea: string) => void
}

export default function SuggestionChips({ onSelect }: SuggestionChipsProps) {
  const [chips, setChips] = useState(() => shuffle(ALL_IDEAS).slice(0, 5))
  const [hovered, setHovered] = useState<number | null>(null)
  const [refreshHovered, setRefreshHovered] = useState(false)

  const refresh = useCallback(() => {
    setChips(shuffle(ALL_IDEAS).slice(0, 5))
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: '500px',
        width: '100%',
      }}
    >
      {chips.map((idea, i) => (
        <button
          key={idea}
          onClick={() => onSelect(idea)}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          style={{
            background: hovered === i ? colors.bgElevated : colors.bgSurface,
            border: `1px solid ${hovered === i ? colors.borderLight : colors.border}`,
            borderRadius: radius.xl,
            color: hovered === i ? colors.textPrimary : colors.textSecondary,
            fontSize: '12px',
            fontFamily: 'inherit',
            padding: '6px 14px',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            whiteSpace: 'nowrap',
          }}
        >
          {idea}
        </button>
      ))}
      <button
        onClick={refresh}
        onMouseEnter={() => setRefreshHovered(true)}
        onMouseLeave={() => setRefreshHovered(false)}
        title="Shuffle suggestions"
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: refreshHovered ? colors.bgElevated : 'transparent',
          border: `1px solid ${refreshHovered ? colors.borderLight : colors.border}`,
          color: colors.textTertiary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'all 0.15s ease',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="1 4 1 10 7 10"></polyline>
          <polyline points="23 20 23 14 17 14"></polyline>
          <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
        </svg>
      </button>
    </div>
  )
}
