import React, { useState, useRef, useEffect } from 'react';

export default function BeforeAfterSlider({ beforeImage, afterImage, height = "400px" }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      style={{
        position: 'relative',
        width: '100%',
        height: height,
        borderRadius: '8px',
        overflow: 'hidden',
        userSelect: 'none',
        cursor: 'ew-resize',
        boxShadow: '0 20px 45px rgba(0,0,0,0.08)',
        border: '1px solid rgba(0,0,0,0.05)'
      }}
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt="After Treatment"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none'
        }}
      />

      {/* Before Image (Overlay Container clipped by width) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${sliderPosition}%`,
          height: '100%',
          overflow: 'hidden',
          transition: isDragging ? 'none' : 'width 0.1s ease-out',
          borderRight: '2px solid rgba(255,255,255,0.7)'
        }}
      >
        <img
          src={beforeImage}
          alt="Before Treatment"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: containerRef.current ? containerRef.current.offsetWidth : '100%',
            height: containerRef.current ? containerRef.current.offsetHeight : '100%',
            maxWidth: 'none',
            objectFit: 'cover',
            pointerEvents: 'none',
            filter: 'sepia(0.35) saturate(0.65) brightness(0.85) hue-rotate(-10deg)'
          }}
        />
      </div>

      {/* Drag Handle Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sliderPosition}%`,
          width: '4px',
          backgroundColor: '#ffffff',
          boxShadow: '0 0 10px rgba(0,0,0,0.3)',
          cursor: 'ew-resize',
          zIndex: 10,
          transform: 'translateX(-50%)',
          transition: isDragging ? 'none' : 'left 0.1s ease-out'
        }}
      >
        {/* Handle circle */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            border: '2px solid #c5a386',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            color: '#111111',
            fontWeight: 'bold',
            pointerEvents: 'none'
          }}
        >
          ↔
        </div>
      </div>

      {/* Labels */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          backgroundColor: 'rgba(26, 26, 26, 0.7)',
          backdropFilter: 'blur(10px)',
          color: '#ffffff',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '9px',
          fontWeight: 700,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          pointerEvents: 'none',
          opacity: sliderPosition < 15 ? 0 : 1,
          transition: 'opacity 0.3s ease',
          zIndex: 5
        }}
      >
        Before
      </div>

      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          backgroundColor: 'rgba(197, 163, 134, 0.85)',
          backdropFilter: 'blur(10px)',
          color: '#ffffff',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '9px',
          fontWeight: 700,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          pointerEvents: 'none',
          opacity: sliderPosition > 85 ? 0 : 1,
          transition: 'opacity 0.3s ease',
          zIndex: 5
        }}
      >
        After
      </div>
    </div>
  );
}
