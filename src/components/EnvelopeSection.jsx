import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, Heart } from 'lucide-react';
import { OPEN_WHEN_LETTER } from '../data/birthdayConfig';
import { fireBlueConfetti } from '../utils/confetti';

export default function EnvelopeSection() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (next) {
      fireBlueConfetti({ x: 0.5, y: 0.55 });
    }
  };

  return (
    <section
      id="letter"
      className="section-shell"
      style={{
        background:
          'linear-gradient(180deg, #e0f2fe 0%, #eff6ff 55%, #dbeafe 100%)',
      }}
    >
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '44px' }}
        >
          <span className="section-kicker">
            <Mail size={14} />
            FROM THE HEART 💌
          </span>
          <h2 className="section-heading gradient-text-blue">
            {OPEN_WHEN_LETTER.heading}
          </h2>
          <p className="section-subtitle">
            Tap the royal blue wax seal to open our note whenever you need a
            reminder of how loved you are.
          </p>
        </motion.div>

        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          {/* Interactive Envelope */}
          <motion.div
            onClick={handleToggle}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close heartfelt letter' : 'Open heartfelt letter'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggle();
              }
            }}
            whileHover={{ y: -4 }}
            style={{
              position: 'relative',
              maxWidth: '460px',
              margin: '0 auto 28px',
              cursor: 'pointer',
              perspective: '1000px',
            }}
          >
            {/* Envelope Body */}
            <div
              style={{
                position: 'relative',
                height: '250px',
                borderRadius: '22px',
                background: 'linear-gradient(145deg, #2563eb 0%, #1e3a8a 100%)',
                boxShadow:
                  '0 24px 50px -12px rgba(30, 58, 138, 0.45), inset 0 1px 2px rgba(255,255,255,0.45)',
                border: '2px solid rgba(191, 219, 254, 0.7)',
                overflow: 'hidden',
              }}
            >
              {/* Inner paper peek */}
              <motion.div
                animate={{ y: isOpen ? -10 : 28 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: '24px',
                  right: '24px',
                  top: '20px',
                  height: '170px',
                  borderRadius: '12px',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  paddingTop: '14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  color: '#0f172a',
                  fontWeight: 800,
                  fontSize: '0.94rem',
                  boxShadow: '0 4px 16px rgba(15, 23, 42, 0.18)',
                  zIndex: isOpen ? 3 : 1,
                }}
              >
                {isOpen ? 'Reading Letter Below 💙' : ''}
              </motion.div>

              {/* Bottom left/right envelope folds */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(155deg, transparent 49.5%, rgba(59,130,246,0.95) 50%)',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(205deg, transparent 49.5%, rgba(30,64,175,0.96) 50%)',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />

              {/* Crisp front label when closed */}
              {!isOpen && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(255, 255, 255, 0.94)',
                    color: '#0f172a',
                    padding: '5px 14px',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    letterSpacing: '0.02em',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.25)',
                    zIndex: 5,
                    whiteSpace: 'nowrap',
                  }}
                >
                  For Saraswati 💌
                </div>
              )}

              {/* Top Flap */}
              <motion.div
                animate={{ rotateX: isOpen ? 180 : 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '132px',
                  transformOrigin: 'top center',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #60a5fa 0%, #2563eb 100%)',
                  borderTop: '2px solid rgba(255,255,255,0.6)',
                  zIndex: isOpen ? 1 : 4,
                }}
              />

              {/* Wax Seal */}
              <motion.div
                animate={{
                  scale: isOpen ? 0.88 : [1, 1.07, 1],
                  y: isOpen ? 36 : 0,
                }}
                transition={{
                  duration: isOpen ? 0.35 : 2.4,
                  repeat: isOpen ? 0 : Infinity,
                }}
                style={{
                  position: 'absolute',
                  top: '98px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '58px',
                  height: '58px',
                  borderRadius: '50%',
                  background:
                    'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #94a3b8 100%)',
                  border: '2px solid #ffffff',
                  boxShadow: '0 8px 22px rgba(15, 23, 42, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5,
                }}
              >
                <Heart size={24} color="#1d4ed8" fill="#2563eb" />
              </motion.div>
            </div>
          </motion.div>

          <button
            type="button"
            className="btn-royal"
            onClick={handleToggle}
            style={{ marginBottom: '28px' }}
          >
            {isOpen ? <MailOpen size={18} /> : <Mail size={18} />}
            <span>{isOpen ? 'Fold Letter Back' : 'Open Letter 💌'}</span>
          </button>

          {/* Revealed Stationery Letter */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="glass-card silver-shimmer-border"
                style={{
                  textAlign: 'left',
                  padding: '34px 30px',
                  background:
                    'linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)',
                  borderRadius: '26px',
                  position: 'relative',
                }}
              >
                <div
                  className="font-serif-display"
                  style={{
                    fontSize: '1.38rem',
                    fontWeight: 700,
                    color: '#1e3a8a',
                    marginBottom: '16px',
                  }}
                >
                  {OPEN_WHEN_LETTER.salutation}
                </div>

                {OPEN_WHEN_LETTER.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    style={{
                      margin: '0 0 15px',
                      fontSize: '1.03rem',
                      lineHeight: 1.75,
                      color: '#1e293b',
                    }}
                  >
                    {para}
                  </p>
                ))}

                <div
                  style={{
                    marginTop: '22px',
                    paddingTop: '16px',
                    borderTop: '1px dashed #bfdbfe',
                  }}
                >
                  <p
                    style={{
                      margin: '0 0 4px',
                      color: '#475569',
                      fontWeight: 600,
                    }}
                  >
                    {OPEN_WHEN_LETTER.signOff}
                  </p>
                  <p
                    className="font-hand"
                    style={{
                      margin: 0,
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      color: '#1d4ed8',
                    }}
                  >
                    {OPEN_WHEN_LETTER.signatures}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
