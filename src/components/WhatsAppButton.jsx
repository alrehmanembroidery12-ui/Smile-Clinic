import React, { useState, useEffect } from 'react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    // Premium custom link
    window.open('https://wa.me/13056821414?text=Hello%20Smile%20Clinic%2C%20I%20would%20like%20to%20schedule%20a%20private%20consultation.', '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Tooltip */}
      <div
        style={{
          backgroundColor: '#23242c',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px',
          padding: '12px 18px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
          color: '#ffffff',
          fontSize: '11px',
          fontWeight: '600',
          letterSpacing: '0.5px',
          whiteSpace: 'nowrap',
          opacity: showTooltip ? 1 : 0,
          transform: showTooltip ? 'translateX(0)' : 'translateX(10px)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
          alignItems: 'flex-end'
        }}
      >
        <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '1px', color: '#c5a386' }}>
          Consultation
        </span>
        <span>Chat with Concierge</span>
      </div>

      {/* Pulsing Button */}
      <div
        onClick={handleClick}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#111111',
          border: '2px solid #c5a386',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          color: '#ffffff',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          position: 'relative',
          transition: 'transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1)'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08) rotate(5deg)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
      >
        {/* Pulsing outer rings */}
        <div className="wa-pulse-ring" />

        {/* WhatsApp Icon SVG */}
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1zm0 4h6m-3-4v4" stroke="#c5a386" strokeWidth="1.5" />
        </svg>
      </div>

      <style>{`
        .wa-pulse-ring {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid rgba(197, 163, 134, 0.4);
          animation: waPulse 2s infinite;
          pointer-events: none;
        }
        @keyframes waPulse {
          0% {
            transform: scale(0.95);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
