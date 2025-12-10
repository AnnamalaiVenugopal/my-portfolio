import React from 'react'

export default function Logo() {
  return (
    <div className="logo-container">
      <svg
        viewBox="0 0 60 60"
        width="40"
        height="40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        {/* Background circle */}
        <circle cx="30" cy="30" r="28" fill="url(#logoGradient)" opacity="0.1" />
        
        {/* Main symbol - stylized "A" */}
        <path
          d="M 30 8 L 50 50 M 30 8 L 10 50"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="16"
          y1="35"
          x2="44"
          y2="35"
          stroke="url(#logoGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient
            id="logoGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <span className="logo-text">AV</span>
    </div>
  )
}
