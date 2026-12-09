import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  VolumeX,
  Sparkles,
  Menu,
  X,
  Gift,
  Crown,
  Flame,
  Film,
  Users,
  Camera,
  Mail,
  Cake,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Welcome', href: '#welcome', icon: Sparkles },
  { label: 'Queen', href: '#queen', icon: Crown },
  { label: 'Roast', href: '#roast', icon: Flame },
  { label: 'Video', href: '#video', icon: Film },
  { label: 'Squad', href: '#squad', icon: Users },
  { label: 'Memories', href: '#memories', icon: Camera },
  { label: 'Letter', href: '#letter', icon: Mail },
  { label: 'Cake', href: '#cake', icon: Cake },
];

export default function Navbar({
  isMusicPlaying,
  isMusicMuted,
  onToggleMusic,
  onTriggerSurprise,
  countdownBadge,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '12px 18px',
      }}
    >
      <nav
        className="glass-card"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '10px 18px',
          borderRadius: '999px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          background: 'rgba(255, 255, 255, 0.85)',
        }}
      >
        {/* Brand */}
        <a
          href="#welcome"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#welcome');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            textDecoration: 'none',
            color: '#0f172a',
            fontWeight: 800,
            letterSpacing: '0.04em',
            fontSize: '0.96rem',
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb, #38bdf8)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
              fontSize: '0.9rem',
            }}
          >
            🎂
          </span>
          <span className="font-serif-display" style={{ fontSize: '1.08rem' }}>
            SARASWATI.EXE
          </span>
        </a>

        {/* Desktop Links */}
        <div className="nav-desktop-links">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="nav-pill-link"
              >
                <Icon size={13} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {countdownBadge && (
            <span className="nav-countdown-pill" title="Countdown to 11 December">
              🎈 {countdownBadge}
            </span>
          )}

          <button
            type="button"
            onClick={onTriggerSurprise}
            aria-label="Random funny birthday surprise message"
            title="Click for a random funny birthday note!"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 13px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.55)',
              background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
              color: '#1d4ed8',
              fontWeight: 700,
              fontSize: '0.78rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <Gift size={14} />
            <span className="hide-on-xs">Surprise</span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Pause birthday music' : 'Play birthday music'}
            title={isMusicPlaying ? 'Music On (Click to pause)' : 'Play Birthday Music'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 13px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.7)',
              background:
                isMusicPlaying && !isMusicMuted
                  ? 'linear-gradient(135deg, #2563eb, #0284c7)'
                  : 'rgba(241, 245, 249, 0.95)',
              color: isMusicPlaying && !isMusicMuted ? '#ffffff' : '#1e3a8a',
              fontWeight: 700,
              fontSize: '0.78rem',
              cursor: 'pointer',
              boxShadow:
                isMusicPlaying && !isMusicMuted
                  ? '0 6px 16px rgba(37, 99, 235, 0.35)'
                  : 'none',
            }}
          >
            {isMusicPlaying && !isMusicMuted ? (
              <Music size={14} />
            ) : (
              <VolumeX size={14} />
            )}
            <span className="hide-on-xs">
              {isMusicMuted ? 'Muted' : isMusicPlaying ? 'Playing' : 'Music'}
            </span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass-card"
            style={{
              maxWidth: '420px',
              margin: '10px auto 0',
              padding: '16px',
              borderRadius: '24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.95)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '14px',
                    textDecoration: 'none',
                    color: '#1e3a8a',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    background: '#eff6ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <Icon size={14} />
                  <span>{link.label}</span>
                </a>
              );
            })}
            <div
              style={{
                gridColumn: 'span 2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                color: '#475569',
                paddingTop: '4px',
              }}
            >
              <Sparkles size={13} color="#2563eb" />
              <span>11 December • {countdownBadge}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-desktop-links {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .nav-pill-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          text-decoration: none;
          color: #334155;
          font-size: 0.81rem;
          font-weight: 600;
          padding: 7px 10px;
          border-radius: 999px;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .nav-pill-link:hover {
          background: rgba(219, 234, 254, 0.9);
          color: #1d4ed8;
          transform: translateY(-1px);
        }
        .nav-countdown-pill {
          font-size: 0.74rem;
          font-weight: 700;
          color: #1e3a8a;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid #bfdbfe;
          padding: 6px 11px;
          border-radius: 999px;
          white-space: nowrap;
        }
        .nav-mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #bfdbfe;
          background: #eff6ff;
          color: #1d4ed8;
          cursor: pointer;
        }
        @media (max-width: 1060px) {
          .nav-desktop-links,
          .nav-countdown-pill {
            display: none;
          }
          .nav-mobile-toggle {
            display: inline-flex;
          }
        }
        @media (max-width: 460px) {
          .hide-on-xs {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
