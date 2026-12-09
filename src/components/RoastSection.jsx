import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';
import {
  SHAYARIS,
  ROAST_CARDS,
  SCRAPBOOK_STICKERS,
} from '../data/birthdayConfig';

export default function RoastSection() {
  const [shayariIndex, setShayariIndex] = useState(0);

  const handleNextShayari = () => {
    setShayariIndex((prev) => (prev + 1) % SHAYARIS.length);
  };

  const currentShayari = SHAYARIS[shayariIndex];

  return (
    <section
      id="roast"
      className="section-shell"
      style={{
        background:
          'linear-gradient(160deg, #0f172a 0%, #172554 48%, #1e3a8a 100%)',
        color: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* Subtle decorative radial lights */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-80px',
          right: '10%',
          width: '360px',
          height: '360px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.22), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="section-inner" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '44px' }}
        >
          <span
            className="section-kicker"
            style={{
              background: 'rgba(30, 58, 138, 0.75)',
              color: '#bae6fd',
              borderColor: 'rgba(125, 211, 252, 0.4)',
            }}
          >
            <Flame size={14} />
            SAVAGE HINGLISH ZONE
          </span>

          <h2
            className="section-heading"
            style={{
              color: '#ffffff',
              textShadow: '0 6px 24px rgba(56, 189, 248, 0.25)',
            }}
          >
            AB THODI BEIZZATI BHI HO JAAYE!
          </h2>

          <p
            className="section-subtitle"
            style={{ color: '#cbd5e1' }}
          >
            Pyaar apni jagah hai, par bina roasting ke birthday adhoora lagta hai.
            Pesh hai kuch original Hinglish shayariyaan sirf madam ke liye! 😂
          </p>
        </motion.div>

        {/* Playful Scrapbook Stickers Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '34px',
          }}
        >
          {SCRAPBOOK_STICKERS.map((sticker, idx) => (
            <motion.span
              key={sticker}
              whileHover={{ scale: 1.08, rotate: idx % 2 === 0 ? -3 : 3 }}
              style={{
                padding: '7px 15px',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: 700,
                background:
                  idx % 2 === 0
                    ? 'linear-gradient(135deg, #ffffff, #dbeafe)'
                    : 'linear-gradient(135deg, #bae6fd, #e0f2fe)',
                color: '#0f172a',
                border: '1.5px solid rgba(255,255,255,0.9)',
                boxShadow: '0 8px 18px rgba(0, 0, 0, 0.22)',
                transform: `rotate(${idx % 2 === 0 ? -2 : 2}deg)`,
                cursor: 'default',
              }}
            >
              {sticker}
            </motion.span>
          ))}
        </div>

        {/* Interactive Shayari Stage */}
        <div style={{ maxWidth: '760px', margin: '0 auto 48px' }}>
          <div
            className="glass-card-dark silver-shimmer-border"
            style={{
              padding: '38px 28px',
              textAlign: 'center',
              position: 'relative',
              minHeight: '300px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <span
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#7dd3fc',
                }}
              >
                {currentShayari.label}
              </span>

              <div style={{ display: 'flex', gap: '6px' }}>
                {SHAYARIS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Jump to shayari ${idx + 1}`}
                    onClick={() => setShayariIndex(idx)}
                    style={{
                      width: idx === shayariIndex ? '24px' : '9px',
                      height: '9px',
                      borderRadius: '999px',
                      border: 'none',
                      cursor: 'pointer',
                      background:
                        idx === shayariIndex
                          ? '#38bdf8'
                          : 'rgba(148, 163, 184, 0.45)',
                      transition: 'all 0.25s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentShayari.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 0.97 }}
                transition={{ duration: 0.32 }}
                style={{ padding: '10px 0 22px' }}
              >
                <div
                  className="font-serif-display"
                  style={{
                    fontSize: 'clamp(1.25rem, 2.7vw, 1.85rem)',
                    fontStyle: 'italic',
                    lineHeight: 1.65,
                    color: '#f8fafc',
                  }}
                >
                  {currentShayari.lines.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn-royal"
                onClick={handleNextShayari}
                style={{
                  background:
                    'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)',
                }}
              >
                <span>NEXT SHAYARI 😂</span>
                <ArrowRight size={17} />
              </button>

              <span style={{ fontSize: '0.84rem', color: '#93c5fd', fontWeight: 600 }}>
                {shayariIndex + 1} / {SHAYARIS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Roast Mini Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '22px',
          }}
        >
          {ROAST_CARDS.map((roast, idx) => (
            <motion.div
              key={roast.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(191, 219, 254, 0.28)',
                borderRadius: '24px',
                padding: '24px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#7dd3fc',
                  }}
                >
                  {roast.badge}
                </span>
                <span
                  className="font-hand"
                  style={{
                    fontSize: '1.1rem',
                    color: '#0f172a',
                    background: '#bae6fd',
                    padding: '2px 10px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    transform: 'rotate(2deg)',
                  }}
                >
                  {roast.sticker}
                </span>
              </div>

              <h3
                className="font-serif-display"
                style={{
                  margin: '0 0 8px',
                  fontSize: '1.28rem',
                  color: '#ffffff',
                }}
              >
                {roast.title}
              </h3>

              <p
                style={{
                  margin: 0,
                  color: '#cbd5e1',
                  fontSize: '0.94rem',
                  lineHeight: 1.65,
                }}
              >
                {roast.body}
              </p>

              <Sparkles
                size={15}
                color="#7dd3fc"
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  right: '18px',
                  opacity: 0.6,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
