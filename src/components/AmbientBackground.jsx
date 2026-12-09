import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FLOATING_HEARTS = [
  { id: 1, left: '6%', size: 18, delay: 0, duration: 11, color: '#60a5fa' },
  { id: 2, left: '16%', size: 14, delay: 2.2, duration: 13, color: '#93c5fd' },
  { id: 3, left: '28%', size: 22, delay: 4.1, duration: 12, color: '#38bdf8' },
  { id: 4, left: '44%', size: 15, delay: 1.5, duration: 14, color: '#3b82f6' },
  { id: 5, left: '61%', size: 20, delay: 3.4, duration: 10.5, color: '#7dd3fc' },
  { id: 6, left: '76%', size: 16, delay: 0.8, duration: 12.5, color: '#2563eb' },
  { id: 7, left: '89%', size: 21, delay: 2.8, duration: 11.5, color: '#60a5fa' },
  { id: 8, left: '94%', size: 13, delay: 5.0, duration: 13.5, color: '#93c5fd' },
];

const FLOATING_BALLOONS = [
  { id: 'b1', left: '4%', delay: 1.2, duration: 22, color: '#7dd3fc', size: 30 },
  { id: 'b2', left: '91%', delay: 4.5, duration: 25, color: '#60a5fa', size: 34 },
  { id: 'b3', left: '22%', delay: 8.5, duration: 24, color: '#93c5fd', size: 26 },
  { id: 'b4', left: '78%', delay: 12.0, duration: 26, color: '#38bdf8', size: 28 },
];

const CONFETTI_SPECKS = [
  { id: 'c1', left: '11%', delay: 0.5, duration: 15, color: '#38bdf8', rot: 40 },
  { id: 'c2', left: '34%', delay: 3.2, duration: 17, color: '#60a5fa', rot: -30 },
  { id: 'c3', left: '54%', delay: 1.8, duration: 16, color: '#cbd5e1', rot: 25 },
  { id: 'c4', left: '69%', delay: 4.6, duration: 14, color: '#2563eb', rot: -45 },
  { id: 'c5', left: '84%', delay: 2.4, duration: 18, color: '#93c5fd', rot: 60 },
];

const TWINKLE_STARS = [
  { id: 1, top: '9%', left: '10%', size: 15, delay: 0 },
  { id: 2, top: '16%', left: '85%', size: 19, delay: 0.8 },
  { id: 3, top: '28%', left: '6%', size: 13, delay: 1.5 },
  { id: 4, top: '34%', left: '92%', size: 17, delay: 0.4 },
  { id: 5, top: '52%', left: '12%', size: 16, delay: 1.9 },
  { id: 6, top: '63%', left: '88%', size: 14, delay: 1.1 },
  { id: 7, top: '78%', left: '7%', size: 18, delay: 2.2 },
  { id: 8, top: '86%', left: '90%', size: 15, delay: 0.6 },
];

export default function AmbientBackground() {
  const [sparkles, setSparkles] = useState([]);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 769px)');
    const updateMatch = () => setIsDesktopPointer(mq.matches);
    updateMatch();
    mq.addEventListener?.('change', updateMatch);
    return () => mq.removeEventListener?.('change', updateMatch);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) return undefined;

    let lastTime = 0;
    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 55) return;
      lastTime = now;

      const id = `${now}-${Math.random()}`;
      setSparkles((prev) => [
        ...prev.slice(-14),
        {
          id,
          x: e.clientX,
          y: e.clientY,
          size: 7 + Math.random() * 7,
        },
      ]);

      setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [isDesktopPointer]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Dreamy blurred blue & silver aura blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-120px',
          left: '-80px',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(125,211,252,0.38) 0%, rgba(219,234,254,0) 72%)',
          filter: 'blur(20px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '32%',
          right: '-110px',
          width: '490px',
          height: '490px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(59,130,246,0.24) 0%, rgba(219,234,254,0) 72%)',
          filter: 'blur(24px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-100px',
          left: '18%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(147,197,253,0.34) 0%, rgba(239,246,255,0) 72%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Twinkling silver-blue stars */}
      {TWINKLE_STARS.map((star) => (
        <svg
          key={star.id}
          viewBox="0 0 24 24"
          className="animate-twinkle"
          style={{
            position: 'absolute',
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        >
          <path
            d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
            fill="rgba(56, 189, 248, 0.48)"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="1"
          />
        </svg>
      ))}

      {/* Subtle Floating Ambient Balloons */}
      {FLOATING_BALLOONS.map((b) => (
        <motion.div
          key={b.id}
          initial={{ y: '108vh', opacity: 0 }}
          animate={{
            y: '-18vh',
            opacity: [0, 0.42, 0.42, 0],
            x: [0, 18, -14, 10, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: b.left,
            width: b.size,
          }}
        >
          <svg viewBox="0 0 40 68" width={b.size} height={Math.round(b.size * 1.7)} fill="none">
            <ellipse cx="20" cy="22" rx="16" ry="20" fill={b.color} opacity="0.55" />
            <ellipse cx="14" cy="14" rx="3.5" ry="6" fill="rgba(255,255,255,0.45)" transform="rotate(-18 14 14)" />
            <path d="M20 42 Q16 52 21 60 Q24 64 19 68" stroke="rgba(148,163,184,0.6)" strokeWidth="1.2" />
          </svg>
        </motion.div>
      ))}

      {/* Gentle Drifting Confetti Ribbons */}
      {CONFETTI_SPECKS.map((c) => (
        <motion.div
          key={c.id}
          initial={{ y: '-8vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '108vh',
            opacity: [0, 0.6, 0.6, 0],
            rotate: c.rot * 6,
            x: [0, 14, -12, 8],
          }}
          transition={{
            duration: c.duration,
            delay: c.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: c.left,
            width: '8px',
            height: '14px',
            borderRadius: '3px',
            background: c.color,
            opacity: 0.45,
          }}
        />
      ))}

      {/* Floating translucent blue hearts */}
      {FLOATING_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{
            y: '-12vh',
            opacity: [0, 0.55, 0.55, 0],
            x: [0, 14, -10, 6, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: heart.left,
            width: heart.size,
            height: heart.size,
          }}
        >
          <svg viewBox="0 0 24 24" fill={heart.color} opacity="0.45">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}

      {/* Desktop-only sparkle cursor trail */}
      {isDesktopPointer &&
        sparkles.map((sp) => (
          <motion.div
            key={sp.id}
            initial={{ opacity: 0.9, scale: 0.4, rotate: 0 }}
            animate={{ opacity: 0, scale: 1.35, y: -14, rotate: 45 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: sp.x - sp.size / 2,
              top: sp.y - sp.size / 2,
              width: sp.size,
              height: sp.size,
              pointerEvents: 'none',
            }}
          >
            <svg viewBox="0 0 24 24" width="100%" height="100%">
              <path
                d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"
                fill="#38bdf8"
              />
            </svg>
          </motion.div>
        ))}
    </div>
  );
}
