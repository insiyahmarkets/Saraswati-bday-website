import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowDown, CalendarHeart, Gift } from 'lucide-react';
import { HERO_CONTENT } from '../data/birthdayConfig';
import { fireCelebrationBurst } from '../utils/confetti';

const RED_HEART_PARTICLES = [
  { id: 1, x: -42, y: -14, size: 11, delay: 0 },
  { id: 2, x: 40, y: -18, size: 13, delay: 0.45 },
  { id: 3, x: -34, y: 24, size: 9, delay: 0.9 },
  { id: 4, x: 36, y: 22, size: 10, delay: 1.35 },
  { id: 5, x: 0, y: -38, size: 12, delay: 0.65 },
];

const HERO_BALLOONS = [
  { id: 1, left: '6%', top: '20%', color: '#3b82f6', highlight: '#93c5fd', delay: 0, size: 52 },
  { id: 2, left: '12%', top: '62%', color: '#38bdf8', highlight: '#e0f2fe', delay: 1.2, size: 42 },
  { id: 3, right: '7%', top: '24%', color: '#2563eb', highlight: '#bae6fd', delay: 0.6, size: 54 },
  { id: 4, right: '13%', top: '66%', color: '#60a5fa', highlight: '#ffffff', delay: 1.8, size: 44 },
];

function Balloon({ style, color, highlight, delay, size }) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{
        y: [0, -18, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 5.2,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="hero-balloon-decor"
      style={{
        position: 'absolute',
        ...style,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <svg width={size} height={size * 1.6} viewBox="0 0 60 96" fill="none">
        <defs>
          <radialGradient id={`bal-${color.replace('#', '')}`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor={highlight} />
            <stop offset="55%" stopColor={color} />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
        </defs>
        <ellipse
          cx="30"
          cy="32"
          rx="24"
          ry="29"
          fill={`url(#bal-${color.replace('#', '')})`}
          opacity="0.9"
        />
        <ellipse cx="21" cy="20" rx="5" ry="9" fill="rgba(255,255,255,0.45)" transform="rotate(-18 21 20)" />
        <polygon points="27,60 33,60 30,65" fill={color} />
        <path
          d="M30 65 Q24 75 31 84 Q36 90 29 96"
          stroke="rgba(148,163,184,0.85)"
          strokeWidth="1.6"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}

export default function HeroSection({ countdown, onStartSurprise }) {
  const [giftOpened, setGiftOpened] = useState(false);

  const handleOpenClick = () => {
    setGiftOpened(true);
    fireCelebrationBurst();
    onStartSurprise?.();
    setTimeout(() => {
      const next = document.querySelector('#queen');
      if (next) {
        next.scrollIntoView({ behavior: 'smooth' });
      }
    }, 700);
  };

  return (
    <section
      id="welcome"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '112px 20px 80px',
        background:
          'radial-gradient(circle at 50% 24%, rgba(255,255,255,0.85) 0%, rgba(219,234,254,0.92) 38%, rgba(186,230,253,0.95) 75%, #dbeafe 100%)',
        overflow: 'hidden',
        zIndex: 2,
      }}
    >
      {/* Decorative Birthday Garland / Top Celebration Aura */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-140px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '720px',
          height: '320px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(37,99,235,0) 70%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative Clouds */}
      <div
        className="animate-float-slow"
        style={{
          position: 'absolute',
          top: '13%',
          left: '4%',
          width: '180px',
          height: '58px',
          borderRadius: '999px',
          background: 'rgba(255,255,255,0.72)',
          filter: 'blur(1px)',
          boxShadow:
            '42px -18px 0 8px rgba(255,255,255,0.65), -30px -10px 0 2px rgba(255,255,255,0.58)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="animate-float-slow"
        style={{
          position: 'absolute',
          bottom: '14%',
          right: '6%',
          width: '170px',
          height: '52px',
          borderRadius: '999px',
          background: 'rgba(255,255,255,0.68)',
          animationDelay: '2.2s',
          boxShadow:
            '34px -15px 0 8px rgba(255,255,255,0.58), -24px -8px 0 4px rgba(255,255,255,0.52)',
          pointerEvents: 'none',
        }}
      />

      {/* Floating Blue & Silver Birthday Balloons */}
      {HERO_BALLOONS.map((b) => (
        <Balloon
          key={b.id}
          style={b.left ? { left: b.left, top: b.top } : { right: b.right, top: b.top }}
          color={b.color}
          highlight={b.highlight}
          delay={b.delay}
          size={b.size}
        />
      ))}

      <div
        style={{
          maxWidth: '940px',
          width: '100%',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 3,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-kicker">
            <Sparkles size={14} />
            {HERO_CONTENT.badge} 🎀
          </span>
        </motion.div>

        {/* Centerpiece Duo: Glowing Cherry-Red Heart + Interactive Blue Birthday Gift */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, type: 'spring' }}
          style={{
            margin: '50px auto 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '28px',
            flexWrap: 'wrap',
          }}
        >
          {/* Glowing Cherry-Red Heart with Floating Red Heart Particles */}
          <div
            style={{
              position: 'relative',
              width: '104px',
              height: '104px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Soft Red Aura Glow */}
            <motion.div
              animate={{
                scale: [1, 1.22, 1],
                opacity: [0.55, 0.85, 0.55],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: '6px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(244,63,94,0.52) 0%, rgba(225,29,72,0.2) 55%, transparent 76%)',
                filter: 'blur(12px)',
                pointerEvents: 'none',
              }}
            />

            {/* Tiny Red Heart Particles Around Main Heart */}
            {RED_HEART_PARTICLES.map((p) => (
              <motion.svg
                key={p.id}
                viewBox="0 0 24 24"
                width={p.size}
                height={p.size}
                initial={{ opacity: 0.3, y: 0 }}
                animate={{
                  y: [-4, -14, -4],
                  opacity: [0.45, 1, 0.45],
                  scale: [0.85, 1.15, 0.85],
                }}
                transition={{
                  duration: 2.6,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'absolute',
                  left: `calc(50% + ${p.x}px)`,
                  top: `calc(50% + ${p.y}px)`,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 0 6px rgba(244, 63, 94, 0.65))',
                }}
              >
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="#fb7185"
                />
              </motion.svg>
            ))}

            {/* Main Cherry-Red Heart (Float + Gentle Heartbeat Pulse) */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                scale: [1, 1.13, 1.02, 1.17, 1],
              }}
              transition={{
                y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 1.75, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{
                position: 'relative',
                zIndex: 2,
                filter:
                  'drop-shadow(0 10px 22px rgba(225, 29, 72, 0.52)) drop-shadow(0 0 12px rgba(251, 113, 133, 0.7))',
              }}
            >
              <svg width="74" height="74" viewBox="0 0 24 24" aria-label="Glowing red heart">
                <defs>
                  <linearGradient id="cherryRedHeart" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff4d6d" />
                    <stop offset="52%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="url(#cherryRedHeart)"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="0.6"
                />
                {/* Gloss highlight */}
                <path
                  d="M7.2 6.2C5.9 6.5 5.2 7.6 5.2 8.9"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </motion.div>
          </div>

          {/* Interactive Blue & Silver Gift Box */}
          <motion.button
            type="button"
            onClick={handleOpenClick}
            aria-label="Interactive birthday gift box"
            animate={
              giftOpened
                ? { scale: [1, 1.12, 1], rotate: [0, -4, 4, 0] }
                : { y: [0, -8, 0] }
            }
            transition={{
              duration: giftOpened ? 0.6 : 2.8,
              repeat: giftOpened ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              position: 'relative',
              display: 'block',
            }}
          >
            {/* Glow behind gift */}
            <div
              style={{
                position: 'absolute',
                inset: '12px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.58), transparent 70%)',
                filter: 'blur(14px)',
                zIndex: 0,
              }}
            />

            <div style={{ position: 'relative', width: '116px', height: '112px', zIndex: 1 }}>
              {/* Gift Lid */}
              <motion.div
                animate={
                  giftOpened
                    ? { y: -28, rotate: -14, x: -10 }
                    : { y: 0, rotate: 0, x: 0 }
                }
                transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                style={{
                  position: 'relative',
                  width: '116px',
                  height: '28px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                  border: '2px solid rgba(255,255,255,0.85)',
                  boxShadow: '0 8px 18px rgba(30,58,138,0.28)',
                  zIndex: 3,
                }}
              >
                {/* Bow loops */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-18px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '2px',
                  }}
                >
                  <span
                    style={{
                      width: '24px',
                      height: '18px',
                      borderRadius: '50% 50% 0 50%',
                      border: '3px solid #e2e8f0',
                      background: 'linear-gradient(135deg, #ffffff, #bae6fd)',
                      transform: 'rotate(-16deg)',
                    }}
                  />
                  <span
                    style={{
                      width: '24px',
                      height: '18px',
                      borderRadius: '50% 50% 50% 0',
                      border: '3px solid #e2e8f0',
                      background: 'linear-gradient(135deg, #ffffff, #bae6fd)',
                      transform: 'rotate(16deg)',
                    }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 0,
                    bottom: 0,
                    width: '20px',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(180deg, #ffffff, #cbd5e1)',
                  }}
                />
              </motion.div>

              {giftOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.4 }}
                  animate={{ opacity: 1, y: -14, scale: 1.1 }}
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: '1.35rem',
                    zIndex: 2,
                  }}
                >
                  🎉✨
                </motion.div>
              )}

              {/* Gift Base */}
              <div
                style={{
                  position: 'relative',
                  width: '102px',
                  height: '72px',
                  margin: '-4px auto 0',
                  borderRadius: '0 0 16px 16px',
                  background:
                    'linear-gradient(160deg, #60a5fa 0%, #2563eb 55%, #1e40af 100%)',
                  border: '2px solid rgba(255,255,255,0.78)',
                  boxShadow: '0 18px 34px rgba(30, 58, 138, 0.34)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 0,
                    bottom: 0,
                    width: '20px',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(180deg, #f8fafc, #cbd5e1)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: 0,
                    right: 0,
                    height: '14px',
                    transform: 'translateY(-50%)',
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0.85), rgba(203,213,225,0.85))',
                  }}
                />
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* Celebratory Birthday Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-serif-display gradient-text-blue"
          style={{
            fontSize: 'clamp(2.65rem, 7vw, 5.25rem)',
            fontWeight: 800,
            lineHeight: 1.06,
            margin: '6px 0 18px',
            letterSpacing: '-0.02em',
            textShadow: '0 10px 30px rgba(37, 99, 235, 0.14)',
          }}
        >
          {HERO_CONTENT.heading}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          style={{
            fontSize: 'clamp(1.06rem, 2.2vw, 1.34rem)',
            color: '#1e293b',
            maxWidth: '660px',
            margin: '0 auto 28px',
            lineHeight: 1.65,
            fontWeight: 500,
          }}
        >
          {HERO_CONTENT.subheading}
        </motion.p>

        {/* Live Countdown to 11 December */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48 }}
          className="glass-card silver-shimmer-border"
          style={{
            maxWidth: '580px',
            margin: '0 auto 32px',
            padding: '18px 20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '0.82rem',
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: '#1d4ed8',
              marginBottom: '12px',
            }}
          >
            <CalendarHeart size={15} />
            <span>
              {countdown.isBirthdayToday
                ? "IT'S 11 DECEMBER — HAPPY BIRTHDAY QUEEN!! 🎉"
                : `COUNTDOWN TO 11 DECEMBER ${countdown.targetYear}`}
            </span>
          </div>

          {countdown.isBirthdayToday ? (
            <div
              className="font-serif-display"
              style={{
                fontSize: '1.35rem',
                fontWeight: 700,
                color: '#0f172a',
              }}
            >
              Today is officially National Saraswati Day! 💙👑
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '10px',
              }}
            >
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  style={{
                    background: 'linear-gradient(160deg, #ffffff, #dbeafe)',
                    borderRadius: '16px',
                    padding: '10px 6px',
                    border: '1px solid rgba(147, 197, 253, 0.75)',
                  }}
                >
                  <div
                    className="font-serif-display"
                    style={{
                      fontSize: 'clamp(1.35rem, 3vw, 1.9rem)',
                      fontWeight: 800,
                      color: '#1e3a8a',
                      lineHeight: 1.1,
                    }}
                  >
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#475569',
                      marginTop: '3px',
                    }}
                  >
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <button
            type="button"
            className="btn-royal"
            onClick={handleOpenClick}
            style={{
              fontSize: '1.06rem',
              padding: '17px 38px',
              boxShadow:
                '0 18px 40px -8px rgba(37, 99, 235, 0.6), 0 0 24px rgba(56, 189, 248, 0.45)',
            }}
          >
            <Gift size={19} />
            <span>{HERO_CONTENT.ctaText}</span>
          </button>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.86rem',
              color: '#334155',
              fontWeight: 600,
            }}
          >
            <ArrowDown size={14} />
            🎈 Scroll &amp; celebrate — made with love by Akruti, Tanay, Shri &amp; Insiyah
          </span>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-balloon-decor {
            opacity: 0.58;
            transform: scale(0.75);
          }
        }
      `}</style>
    </section>
  );
}
