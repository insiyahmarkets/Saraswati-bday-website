import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cake, Sparkles, RotateCcw } from 'lucide-react';
import { CAKE_MESSAGES } from '../data/birthdayConfig';
import { fireCelebrationBurst } from '../utils/confetti';

const CANDLE_POSITIONS = [22, 36, 50, 64, 78];

function FireworksCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      '#ffffff',
      '#93c5fd',
      '#38bdf8',
      '#60a5fa',
      '#e2e8f0',
      '#fde047',
      '#fb7185',
    ];

    const spawnBurst = () => {
      const cx = canvas.width * (0.14 + Math.random() * 0.72);
      const cy = canvas.height * (0.12 + Math.random() * 0.46);
      const count = 52;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.15;
        const speed = 1.8 + Math.random() * 4.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          radius: 2.1 + Math.random() * 2.5,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    spawnBurst();
    setTimeout(spawnBurst, 280);
    const interval = setInterval(spawnBurst, 780);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.alpha > 0.03);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // gentle gravity
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

export default function CakeSection() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wished, setWished] = useState(false);

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWished(true);
    fireCelebrationBurst();
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setWished(false);
  };

  return (
    <section
      id="cake"
      className="section-shell"
      style={{
        background:
          'linear-gradient(165deg, #0f172a 0%, #1e3a8a 52%, #1d4ed8 100%)',
        color: '#ffffff',
        overflow: 'hidden',
      }}
    >
      <FireworksCanvas active={wished} />

      {/* Celebratory Floating Hearts & Stars when wish is made */}
      <AnimatePresence>
        {wished && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 1,
              overflow: 'hidden',
            }}
          >
            {[
              { left: '10%', icon: '💙', delay: 0 },
              { left: '22%', icon: '✨', delay: 0.3 },
              { left: '36%', icon: '🎉', delay: 0.6 },
              { left: '64%', icon: '✨', delay: 0.2 },
              { left: '78%', icon: '💙', delay: 0.5 },
              { left: '90%', icon: '🌟', delay: 0.8 },
            ].map((item, idx) => (
              <motion.span
                key={idx}
                initial={{ y: '92%', opacity: 0, scale: 0.6 }}
                animate={{
                  y: '-10%',
                  opacity: [0, 0.95, 0.95, 0],
                  scale: [0.8, 1.25, 1],
                }}
                transition={{
                  duration: 4.4,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                style={{
                  position: 'absolute',
                  left: item.left,
                  fontSize: '1.6rem',
                }}
              >
                {item.icon}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="section-inner" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '42px' }}
        >
          <span
            className="section-kicker"
            style={{
              background: 'rgba(255, 255, 255, 0.14)',
              color: '#bae6fd',
              borderColor: 'rgba(186, 230, 253, 0.4)',
            }}
          >
            <Cake size={14} />
            BIRTHDAY CAKE SURPRISE
          </span>

          <h2 className="section-heading" style={{ color: '#ffffff' }}>
            {CAKE_MESSAGES.heading}
          </h2>
          <p className="section-subtitle" style={{ color: '#dbeafe' }}>
            Close your eyes, make your biggest wish, and blow out all five
            candles!
          </p>
        </motion.div>

        {/* Animated Blue & Silver Birthday Cake */}
        <div
          style={{
            maxWidth: '460px',
            margin: '0 auto 30px',
            paddingTop: '48px',
            position: 'relative',
          }}
        >
          {/* Ambient glow behind cake */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '280px',
              height: '200px',
              borderRadius: '50%',
              background: candlesLit
                ? 'radial-gradient(circle, rgba(253,224,71,0.28), rgba(56,189,248,0.18), transparent 72%)'
                : 'radial-gradient(circle, rgba(56,189,248,0.34), transparent 72%)',
              filter: 'blur(18px)',
              pointerEvents: 'none',
            }}
          />

          <div
            onClick={candlesLit ? handleMakeWish : undefined}
            style={{
              position: 'relative',
              width: '300px',
              margin: '0 auto',
              cursor: candlesLit ? 'pointer' : 'default',
            }}
            title={candlesLit ? 'Click to blow out candles!' : undefined}
          >
            {/* Candles Row */}
            <div
              style={{
                position: 'relative',
                height: '62px',
                width: '220px',
                margin: '0 auto -6px',
                zIndex: 4,
              }}
            >
              {CANDLE_POSITIONS.map((leftPct, idx) => (
                <div
                  key={leftPct}
                  style={{
                    position: 'absolute',
                    left: `${leftPct}%`,
                    bottom: 0,
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  {/* Flame or Smoke */}
                  {candlesLit ? (
                    <div
                      className="candle-flame"
                      style={{
                        width: '14px',
                        height: '22px',
                        borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                        background:
                          'radial-gradient(circle at 50% 70%, #ffffff 10%, #fde047 48%, #fb923c 100%)',
                        boxShadow:
                          '0 0 14px rgba(253, 224, 71, 0.9), 0 0 26px rgba(251, 146, 60, 0.6)',
                        marginBottom: '2px',
                        animationDelay: `${idx * 0.12}s`,
                      }}
                    />
                  ) : (
                    <div
                      className="candle-smoke"
                      style={{
                        width: '12px',
                        height: '18px',
                        borderRadius: '50%',
                        background: 'rgba(226, 232, 240, 0.55)',
                        filter: 'blur(3px)',
                        marginBottom: '4px',
                      }}
                    />
                  )}

                  {/* Wick */}
                  <div
                    style={{
                      width: '2px',
                      height: '5px',
                      background: '#334155',
                    }}
                  />

                  {/* Candle Stick */}
                  <div
                    style={{
                      width: '12px',
                      height: '40px',
                      borderRadius: '5px 5px 2px 2px',
                      background:
                        idx % 2 === 0
                          ? 'repeating-linear-gradient(45deg, #ffffff, #ffffff 5px, #60a5fa 5px, #60a5fa 10px)'
                          : 'repeating-linear-gradient(45deg, #e0f2fe, #e0f2fe 5px, #2563eb 5px, #2563eb 10px)',
                      border: '1px solid rgba(255,255,255,0.75)',
                      boxShadow: '0 3px 8px rgba(15, 23, 42, 0.25)',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Top Cake Tier */}
            <div
              style={{
                position: 'relative',
                width: '214px',
                height: '76px',
                margin: '0 auto',
                borderRadius: '18px 18px 8px 8px',
                background:
                  'linear-gradient(180deg, #93c5fd 0%, #60a5fa 55%, #3b82f6 100%)',
                border: '2px solid rgba(255,255,255,0.7)',
                boxShadow: 'inset 0 -8px 14px rgba(30, 58, 138, 0.25)',
                zIndex: 3,
                overflow: 'hidden',
              }}
            >
              {/* White & Silver Frosting Drips */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '22px',
                  background: 'linear-gradient(180deg, #ffffff, #e0f2fe)',
                  borderRadius: '16px 16px 10px 10px',
                }}
              />
              {/* Silver Pearls */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '6px',
                  left: '12px',
                  right: '12px',
                  display: 'flex',
                  justifyContent: 'space-around',
                }}
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background:
                        'radial-gradient(circle at 30% 30%, #ffffff, #cbd5e1)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Cake Tier */}
            <div
              style={{
                position: 'relative',
                width: '276px',
                height: '92px',
                margin: '-4px auto 0',
                borderRadius: '18px 18px 14px 14px',
                background:
                  'linear-gradient(180deg, #3b82f6 0%, #2563eb 55%, #1d4ed8 100%)',
                border: '2px solid rgba(255,255,255,0.72)',
                boxShadow: '0 18px 35px rgba(0, 0, 0, 0.32)',
                zIndex: 2,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Frosting top edge */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '20px',
                  background: 'linear-gradient(180deg, #f8fafc, #bae6fd)',
                }}
              />

              {/* Cake plaque */}
              <span
                className="font-hand"
                style={{
                  marginTop: '14px',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  textShadow: '0 2px 6px rgba(15, 23, 42, 0.4)',
                  letterSpacing: '0.03em',
                }}
              >
                Saraswati 💙 11.12
              </span>
            </div>

            {/* Silver Cake Stand */}
            <div
              style={{
                width: '306px',
                height: '16px',
                margin: '-2px auto 0',
                borderRadius: '999px',
                background:
                  'linear-gradient(180deg, #ffffff 0%, #cbd5e1 65%, #94a3b8 100%)',
                boxShadow: '0 10px 26px rgba(0, 0, 0, 0.35)',
                zIndex: 1,
              }}
            />
            <div
              style={{
                width: '104px',
                height: '22px',
                margin: '0 auto',
                background: 'linear-gradient(180deg, #94a3b8, #cbd5e1)',
                borderRadius: '0 0 12px 12px',
              }}
            />
          </div>
        </div>

        {/* Action Button & Wish Reveal */}
        <div style={{ textAlign: 'center' }}>
          {candlesLit ? (
            <button
              type="button"
              className="btn-royal"
              onClick={handleMakeWish}
              style={{
                background:
                  'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)',
                fontSize: '1.05rem',
                padding: '16px 36px',
              }}
            >
              <Sparkles size={18} />
              <span>{CAKE_MESSAGES.buttonText}</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-silver"
              onClick={handleRelight}
            >
              <RotateCcw size={16} />
              <span>{CAKE_MESSAGES.relightText}</span>
            </button>
          )}

          <AnimatePresence>
            {wished && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45 }}
                className="glass-card silver-shimmer-border"
                style={{
                  maxWidth: '720px',
                  margin: '32px auto 0',
                  padding: '34px 26px',
                  background:
                    'linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(219, 234, 254, 0.95) 100%)',
                  color: '#0f172a',
                  boxShadow:
                    '0 28px 70px -12px rgba(2, 6, 23, 0.5), 0 0 45px rgba(56, 189, 248, 0.45)',
                }}
              >
                <motion.h3
                  animate={{
                    textShadow: [
                      '0 0 12px rgba(56,189,248,0.25)',
                      '0 0 28px rgba(37,99,235,0.45)',
                      '0 0 12px rgba(56,189,248,0.25)',
                    ],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="font-serif-display gradient-text-blue"
                  style={{
                    margin: '0 0 10px',
                    fontSize: 'clamp(1.75rem, 4vw, 2.55rem)',
                    fontWeight: 800,
                  }}
                >
                  {CAKE_MESSAGES.revealedTitle}
                </motion.h3>

                <p
                  className="font-serif-display"
                  style={{
                    margin: '0 0 12px',
                    fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)',
                    fontWeight: 700,
                    color: '#1d4ed8',
                  }}
                >
                  {CAKE_MESSAGES.revealedHeadline}
                </p>

                <p
                  style={{
                    margin: 0,
                    fontSize: '1.08rem',
                    lineHeight: 1.72,
                    color: '#1e293b',
                    fontWeight: 500,
                  }}
                >
                  {CAKE_MESSAGES.revealedSubtitle}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
