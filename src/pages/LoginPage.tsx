import React, { useState } from 'react'
import { colors, radius } from '../theme'
import Logo from '../components/Logo'

interface LoginPageProps {
  onLogin: () => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [googleHovered, setGoogleHovered] = useState(false)
  const [appleHovered, setAppleHovered] = useState(false)

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: colors.bgApp,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0',
          width: '100%',
          maxWidth: '380px',
        }}
      >
        {/* Logo */}
        <Logo size={70} color={colors.textPrimary} />

        {/* App name */}
        <div
          style={{
            fontSize: '22px',
            fontWeight: 600,
            color: colors.textPrimary,
            marginTop: '12px',
            marginBottom: '40px',
            letterSpacing: '-0.3px',
          }}
        >
          Acyrx
        </div>

        {/* Auth card */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {/* Google sign-in */}
          <button
            onClick={onLogin}
            onMouseEnter={() => setGoogleHovered(true)}
            onMouseLeave={() => setGoogleHovered(false)}
            style={{
              width: '100%',
              height: '44px',
              borderRadius: '12px',
              background: googleHovered ? '#f0f0f0' : '#ffffff',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
              transition: 'background 0.15s ease',
            }}
          >
            {/* Google G logo */}
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z" fill="#4285F4"/>
              <path d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z" fill="#34A853"/>
              <path d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z" fill="#FBBC05"/>
              <path d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z" fill="#EA4335"/>
            </svg>
            <span
              style={{
                fontSize: '14px',
                fontWeight: 500,
                color: '#000000',
                fontFamily: 'inherit',
              }}
            >
              Sign in with Google
            </span>
          </button>

          {/* Apple sign-in */}
          <button
            onClick={onLogin}
            onMouseEnter={() => setAppleHovered(true)}
            onMouseLeave={() => setAppleHovered(false)}
            style={{
              width: '100%',
              height: '44px',
              borderRadius: '12px',
              background: appleHovered ? '#1a1a1a' : '#000000',
              border: `1px solid rgba(255,255,255,0.15)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
              transition: 'background 0.15s ease',
            }}
          >
            {/* Apple logo */}
            <svg width="16" height="18" viewBox="0 0 814 1000" fill="white">
              <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 405.8 8 244.3 8 123.4 8 69.2 24.2 20.6 53 5.4 81.7-9.8 117-15 156.5-15c104.5 0 176.7 75.4 234.5 75.4 56.6 0 146.5-80.2 254.4-80.2 41.1 0 144.2 5.8 219.7 90.7zm-310.9 42.5c-13.6-22.7-54-94.6-54-94.6S382.5 254.4 327 293.8c-21.7 15.4-26.2 14.3-32.9 14.3-6.7 0-13.6-2.3-13.6-18.3 0-25.8 36.7-59 97-59 60.3 0 91.4 31 95.2 31z"/>
            </svg>
            <span
              style={{
                fontSize: '14px',
                fontWeight: 500,
                color: '#ffffff',
                fontFamily: 'inherit',
              }}
            >
              Continue with Apple
            </span>
          </button>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: '28px',
            fontSize: '11px',
            color: colors.textTertiary,
            textAlign: 'center',
            lineHeight: 1.6,
          }}
        >
          By continuing, you agree to our{' '}
          <span style={{ color: colors.textSecondary, cursor: 'pointer' }}>Terms of Service</span>
          {' '}and{' '}
          <span style={{ color: colors.textSecondary, cursor: 'pointer' }}>Privacy Policy</span>
        </div>
      </div>
    </div>
  )
}
