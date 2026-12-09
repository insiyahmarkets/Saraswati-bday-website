import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles, X, ImagePlus } from 'lucide-react';
import { MEMORY_PHOTOS } from '../data/birthdayConfig';

function Tape({ color }) {
  const cls =
    color === 'silver'
      ? 'washi-silver'
      : color === 'royal'
      ? 'washi-royal'
      : 'washi-sky';
  return <div className={`washi-tape ${cls}`} aria-hidden="true" />;
}

export default function MemoryLaneSection() {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <section
      id="memories"
      className="section-shell scrapbook-bg"
      style={{
        borderTop: '1px solid rgba(147, 197, 253, 0.45)',
        borderBottom: '1px solid rgba(147, 197, 253, 0.45)',
      }}
    >
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '50px' }}
        >
          <span className="section-kicker">
            <Camera size={14} />
            DIGITAL SCRAPBOOK GALLERY 📸
          </span>
          <h2 className="section-heading gradient-text-blue">MEMORY LANE</h2>
          <p className="section-subtitle">
            Moments captured, roasted, and treasured forever — tap any Polaroid
            for a closer look! 💙
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
            gap: '34px 26px',
            alignItems: 'start',
          }}
        >
          {MEMORY_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30, rotate: photo.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{
                rotate: 0,
                y: -10,
                scale: 1.03,
                transition: { type: 'spring', stiffness: 260, damping: 18 },
              }}
              onClick={() => setActivePhoto(photo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActivePhoto(photo);
                }
              }}
              style={{
                position: 'relative',
                background: '#ffffff',
                padding: '16px 16px 26px',
                borderRadius: '8px',
                boxShadow:
                  '0 20px 38px -12px rgba(15, 23, 42, 0.2), 0 4px 10px rgba(37, 99, 235, 0.1)',
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
              }}
            >
              <Tape color={photo.tapeColor} />

              {/* Polaroid Photo Window */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 4.2',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  padding: photo.imageUrl ? '4px' : 0,
                  background:
                    'linear-gradient(155deg, #f8fbff 0%, #e0f2fe 52%, #dbeafe 100%)',
                  border: '1px solid #cbd5e1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {photo.imageUrl ? (
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      borderRadius: '2px',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      padding: '20px',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '58px',
                        height: '58px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.85)',
                        border: '1.5px solid #93c5fd',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563eb',
                        boxShadow: '0 8px 18px rgba(37, 99, 235, 0.12)',
                      }}
                    >
                      <ImagePlus size={26} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.13em',
                        color: '#1d4ed8',
                        background: 'rgba(255,255,255,0.85)',
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {photo.label}
                    </span>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.8rem',
                        color: '#334155',
                        lineHeight: 1.45,
                        maxWidth: '190px',
                      }}
                    >
                      {photo.placeholderHint}
                    </p>
                  </div>
                )}

                {/* Tiny corner date stamp */}
                <span
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '8px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    color: '#1e3a8a',
                    background: 'rgba(255,255,255,0.88)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                  }}
                >
                  {photo.dateTag}
                </span>
              </div>

              {/* Handwritten Polaroid Caption */}
              <div
                style={{
                  marginTop: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <p
                  className="font-hand"
                  style={{
                    margin: 0,
                    fontSize: '1.38rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    lineHeight: 1.2,
                  }}
                >
                  {photo.caption}
                </p>
                <Sparkles size={16} color="#38bdf8" style={{ flexShrink: 0 }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Polaroid Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.72)',
              backdropFilter: 'blur(8px)',
              zIndex: 80,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '20px 20px 28px',
                maxWidth: '440px',
                width: '100%',
                position: 'relative',
                boxShadow: '0 28px 60px rgba(0,0,0,0.4)',
              }}
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setActivePhoto(null)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#0f172a',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 4,
                }}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  width: '100%',
                  maxHeight: '68vh',
                  aspectRatio: activePhoto.imageUrl ? undefined : '1 / 1',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  background: 'linear-gradient(145deg, #dbeafe, #eff6ff)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: activePhoto.imageUrl ? 0 : '24px',
                  textAlign: 'center',
                }}
              >
                {activePhoto.imageUrl ? (
                  <img
                    src={activePhoto.imageUrl}
                    alt={activePhoto.caption}
                    style={{
                      width: '100%',
                      maxHeight: '68vh',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                ) : (
                  <>
                    <ImagePlus size={42} color="#2563eb" />
                    <p
                      style={{
                        margin: '14px 0 6px',
                        fontWeight: 800,
                        color: '#1e3a8a',
                      }}
                    >
                      {activePhoto.label}
                    </p>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>
                      {activePhoto.placeholderHint}
                    </p>
                  </>
                )}
              </div>

              <p
                className="font-hand"
                style={{
                  margin: '16px 0 0',
                  fontSize: '1.65rem',
                  fontWeight: 700,
                  color: '#0f172a',
                  textAlign: 'center',
                }}
              >
                {activePhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
