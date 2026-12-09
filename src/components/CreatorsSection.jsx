import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart } from 'lucide-react';
import { CREATORS } from '../data/birthdayConfig';

export default function CreatorsSection() {
  return (
    <section
      id="squad"
      className="section-shell"
      style={{
        background:
          'linear-gradient(180deg, #f0f9ff 0%, #ffffff 50%, #e0f2fe 100%)',
      }}
    >
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <span className="section-kicker">
            <Users size={14} />
            FOUR PEOPLE, ONE SPECIAL GIRL 💌
          </span>
          <h2 className="section-heading gradient-text-blue">
            THE PEOPLE BEHIND THIS PAGALPAN
          </h2>
          <p className="section-subtitle" style={{ fontWeight: 600, color: '#1e3a8a' }}>
            Four different personalities, one common mission: Making Saraswati&apos;s
            birthday unforgettable!
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))',
            gap: '24px',
          }}
        >
          {CREATORS.map((creator, idx) => (
            <motion.article
              key={creator.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -7 }}
              className="glass-card silver-shimmer-border"
              style={{
                padding: '26px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background:
                  'linear-gradient(165deg, rgba(255,255,255,0.92), rgba(219,234,254,0.68))',
                position: 'relative',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '16px',
                        background:
                          'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '1.2rem',
                        boxShadow: '0 8px 18px rgba(37, 99, 235, 0.28)',
                      }}
                    >
                      {creator.name[0]}
                    </div>
                    <div>
                      <h3
                        className="font-serif-display"
                        style={{
                          margin: 0,
                          fontSize: '1.38rem',
                          color: '#0f172a',
                        }}
                      >
                        {creator.heart} {creator.name}
                      </h3>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: '#2563eb',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {creator.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Message Box */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.84)',
                    border: '1px dashed #93c5fd',
                    borderRadius: '18px',
                    padding: '16px',
                    minHeight: '132px',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.93rem',
                      lineHeight: 1.65,
                      color: '#334155',
                    }}
                  >
                    {creator.message}
                  </p>
                </div>
              </div>

              <div
                style={{
                  marginTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: '#475569',
                }}
              >
                <span>{creator.role}</span>
                <Heart size={14} color="#2563eb" fill="#93c5fd" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
