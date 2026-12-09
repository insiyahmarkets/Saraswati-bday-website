import React from 'react';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';
import { PROFILE_CARDS } from '../data/birthdayConfig';

export default function QueenSection() {
  return (
    <section
      id="queen"
      className="section-shell"
      style={{
        background:
          'linear-gradient(180deg, #e0f2fe 0%, #f8fbff 48%, #eff6ff 100%)',
      }}
    >
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '52px' }}
        >
          <span className="section-kicker">
            <Crown size={14} />
            ROYAL PROFILE DOSSIER
          </span>
          <h2 className="section-heading gradient-text-blue">
            THE ONE AND ONLY MISS SARASWATI 👑
          </h2>
          <p className="section-subtitle">
            Official character stats — verified by four friends who have survived
            both her academic aura and her silent side-eye.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))',
            gap: '24px',
          }}
        >
          {PROFILE_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card silver-shimmer-border"
              style={{
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              {/* Subtle top-right ribbon corner glow */}
              <div
                style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(56,189,248,0.22), transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '18px',
                  }}
                >
                  <span
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '18px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.7rem',
                      background:
                        'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
                      border: '1.5px solid rgba(147, 197, 253, 0.75)',
                      boxShadow: '0 8px 20px rgba(37, 99, 235, 0.12)',
                    }}
                  >
                    {card.emoji}
                  </span>

                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      color: '#1d4ed8',
                      background: 'rgba(219, 234, 254, 0.75)',
                      padding: '5px 11px',
                      borderRadius: '999px',
                      border: '1px solid rgba(147, 197, 253, 0.6)',
                    }}
                  >
                    {card.tag}
                  </span>
                </div>

                <h3
                  className="font-serif-display"
                  style={{
                    fontSize: '1.42rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    margin: '0 0 10px',
                  }}
                >
                  {card.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: '#334155',
                    fontSize: '0.97rem',
                    lineHeight: 1.68,
                  }}
                >
                  {card.description}
                </p>
              </div>

              <div
                style={{
                  marginTop: '22px',
                  paddingTop: '14px',
                  borderTop: '1px dashed rgba(147, 197, 253, 0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#2563eb',
                }}
              >
                <span>Status: Verified Iconic</span>
                <span>💙 10/10</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
