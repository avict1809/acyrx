import React from 'react'

interface LogoProps {
  size?: number
  color?: string
}

export default function Logo({ size = 48, color = '#ffffff' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Acyrx logo"
    >
      {/* Left angle bracket < */}
      <path
        d="M28 8L8 30L28 52"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Right angle bracket > */}
      <path
        d="M52 8L72 30L52 52"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}
