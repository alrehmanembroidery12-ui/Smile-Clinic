import React, { useState } from 'react';

export default function InteriorGallery() {
  const [activeImage, setActiveImage] = useState(null);

  const galleryItems = [
    {
      title: "The Reception Lounge",
      desc: "Designed for ultimate relaxation and calm, resembling a private members club.",
      img: "/luxury_lobby.png"
    },
    {
      title: "State-of-the-Art Treatment Suite",
      desc: "Equipped with advanced visual diagnostics and comforting ergonomic designs.",
      img: "/luxury_clinic_room.png"
    },
    {
      title: "Digital Fabrication Laboratory",
      desc: "Where our master ceramists sculpt and bake bespoke ceramic smile elements.",
      img: "/dental_laboratory.png"
    }
  ];

  return (
    <section style={{ padding: '100px 0', backgroundColor: '#fdfcfb', borderTop: '1px solid rgba(0,0,0,0.04)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '3px', color: '#c5a386', display: 'block', marginBottom: '15px' }}>
            The Space
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', fontFamily: "'Playfair Display', serif", color: '#111111', margin: '0 0 15px 0', lineHeight: 1.1 }}>
            The Sanctuary
          </h2>
          <p style={{ fontSize: '15px', color: '#666666', maxWidth: '500px', margin: '0 auto', fontFamily: "'Inter', sans-serif" }}>
            Take a look inside our high-end clinics where clinical excellence meets serene hospitality.
          </p>
        </div>

        {/* Responsive Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImage(item)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                borderRadius: '8px',
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                boxShadow: '0 15px 35px rgba(0,0,0,0.04)',
                border: '1px solid rgba(0,0,0,0.03)',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
            >
              {/* Image box */}
              <div style={{ width: '100%', aspectRatio: '16/10', overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.06)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>

              {/* Content box */}
              <div style={{ padding: '30px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: '#111111', marginBottom: '10px', fontWeight: 500 }}>
                    {item.title}
                  </h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#666666', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
                <div style={{ marginTop: '20px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#c5a386' }}>
                  View Details &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Overlay Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 10, 10, 0.95)',
            backdropFilter: 'blur(15px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '40px',
            cursor: 'zoom-out'
          }}
        >
          <div style={{ maxWidth: '1000px', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ width: '100%', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
              <img src={activeImage.img} alt={activeImage.title} style={{ width: '100%', maxHeight: '75vh', objectFit: 'contain' }} />
            </div>
            <div style={{ color: '#ffffff' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', color: '#ffffff', marginBottom: '8px' }}>{activeImage.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>{activeImage.desc}</p>
            </div>
          </div>
          <div style={{ position: 'absolute', top: '30px', right: '30px', color: '#ffffff', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '50px' }}>
            Close [✕]
          </div>
        </div>
      )}
    </section>
  );
}
