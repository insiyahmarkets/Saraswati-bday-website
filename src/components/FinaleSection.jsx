import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import { FINALE_CONTENT } from '../data/birthdayConfig';
import { fireCelebrationBurst } from '../utils/confetti';

export default function FinaleSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="finale"
      className="section-shell"
      style={{
        background:
          'linear-gradient(180deg, #eff6ff 0%, #dbeafe 45%, #bfdbfe 100%)',
        textAlign: 'center',
        paddingBottom: '88px',
        overflow: 'hidden',
      }}
    >
      <div className="section-inner" style={{ maxWidth: '820px' }}>
        {/* Animated Pulsing Blue Heart */}
        <motion.div
          animate={{
            scale: [1, 1.14, 1, 1.1, 1],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            width: '92px',
            height: '92px',
            margin: '0 auto 28px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
            border: '2px solid rgba(255,255,255,0.9)',
            boxShadow:
              '0 18px 40px rgba(37, 99, 235, 0.28), 0 0 28px rgba(56, 189, 248, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.7rem',
          }}
        >
          💙
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="section-heading gradient-text-blue"
        >
          {FINALE_CONTENT.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontSize: 'clamp(1.06rem, 2.2vw, 1.24rem)',
            color: '#1e293b',
            lineHeight: 1.72,
            maxWidth: '640px',
            margin: '0 auto 30px',
            fontWeight: 500,
          }}
        >
          {FINALE_CONTENT.text}
        </motion.p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            marginBottom: '38px',
          }}
        >
          <button
            type="button"
            className="btn-royal"
            onClick={() => fireCelebrationBurst()}
          >
            <Sparkles size={17} />
            <span>Final Birthday Confetti 🎉</span>
          </button>

          <button
            type="button"
            className="btn-silver"
            onClick={scrollToTop}
          >
            <ArrowUp size={16} />
            <span>Back to Top 👑</span>
          </button>
        </div>

        <div
          className="glass-card"
          style={{
            display: 'inline-block',
            padding: '14px 28px',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.85)',
          }}
        >
          <span
            className="font-serif-display"
            style={{
              fontSize: '1.08rem',
              fontWeight: 700,
              color: '#1e3a8a',
            }}
          >
            {FINALE_CONTENT.credit}
          </span>
        </div>
      </div>
    </footer>
  );
}
