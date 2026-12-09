import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music2 } from 'lucide-react';

export default function FloatingMusicPlayer({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      style={{
        position: 'fixed',
        bottom: '18px',
        right: '18px',
        zIndex: 60,
      }}
    >
      <div
        className="glass-card silver-shimmer-border"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '9px 14px',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.9)',
          boxShadow:
            '0 16px 36px -8px rgba(30, 58, 138, 0.3), 0 4px 14px rgba(56, 189, 248, 0.25)',
        }}
      >
        {/* Play / Pause Button */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause birthday music' : 'Play birthday music'}
          title={isPlaying ? 'Pause Birthday Tune' : 'Play Birthday Tune'}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.7)',
            background: 'linear-gradient(135deg, #2563eb, #0284c7)',
            color: '#ffffff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 6px 14px rgba(37, 99, 235, 0.35)',
            flexShrink: 0,
          }}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
        </button>

        {/* Track Label & Animated Equalizer */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: '86px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.73rem',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.1,
            }}
          >
            <Music2 size={12} color="#2563eb" />
            <span>Birthday Tune</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '3px',
            }}
          >
            {/* Animated Visualizer Bars */}
            <div
              aria-hidden="true"
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: '2.5px',
                height: '12px',
              }}
            >
              {[0.55, 0.95, 0.7, 0.85].map((scale, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying && !isMuted
                      ? {
                          height: ['4px', `${Math.round(scale * 12)}px`, '5px'],
                        }
                      : { height: '4px' }
                  }
                  transition={
                    isPlaying && !isMuted
                      ? {
                          duration: 0.55 + i * 0.12,
                          repeat: Infinity,
                          repeatType: 'reverse',
                          ease: 'easeInOut',
                        }
                      : { duration: 0.2 }
                  }
                  style={{
                    width: '3px',
                    borderRadius: '999px',
                    background:
                      isPlaying && !isMuted
                        ? 'linear-gradient(180deg, #38bdf8, #2563eb)'
                        : '#94a3b8',
                    display: 'inline-block',
                  }}
                />
              ))}
            </div>

            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                color: isPlaying ? '#1d4ed8' : '#64748b',
              }}
            >
              {isMuted ? 'Muted' : isPlaying ? 'Playing' : 'Paused'}
            </span>
          </div>
        </div>

        {/* Mute / Unmute Button */}
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute birthday music' : 'Mute birthday music'}
          title={isMuted ? 'Unmute Music' : 'Mute Music'}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid #bfdbfe',
            background: isMuted ? '#fee2e2' : '#eff6ff',
            color: isMuted ? '#dc2626' : '#1d4ed8',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>
    </motion.div>
  );
}
