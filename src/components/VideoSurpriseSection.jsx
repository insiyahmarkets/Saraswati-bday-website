import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Sparkles,
  Clapperboard,
} from 'lucide-react';
import { VIDEO_SURPRISE } from '../data/birthdayConfig';
import { fireBlueConfetti } from '../utils/confetti';

const SURROUNDING_HEARTS = [
  { id: 1, top: '10%', left: '3%', delay: 0, size: 20 },
  { id: 2, top: '76%', left: '4%', delay: 1.1, size: 16 },
  { id: 3, top: '16%', right: '4%', delay: 0.5, size: 18 },
  { id: 4, top: '72%', right: '3%', delay: 1.6, size: 22 },
];

function FilmPerforations() {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '8px 14px',
        background: 'rgba(15, 23, 42, 0.72)',
        borderBottom: '1px solid rgba(147, 197, 253, 0.22)',
      }}
    >
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          style={{
            width: '18px',
            height: '10px',
            borderRadius: '3px',
            background: 'rgba(191, 219, 254, 0.22)',
            border: '1px solid rgba(191, 219, 254, 0.3)',
            flexShrink: 1,
          }}
        />
      ))}
    </div>
  );
}

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * ============================================================================
 * SPECIAL VIDEO SURPRISE SECTION
 * ============================================================================
 * Automatically checks for `public/videos/saraswati-birthday.mp4`
 * (configured in `src/data/birthdayConfig.js` -> `VIDEO_SURPRISE.videoSrc`).
 *
 * TO ADD YOUR VIDEO:
 * 1. Save your group video as: `public/videos/saraswati-birthday.mp4`
 * 2. Refresh the page — the live cinema player automatically activates!
 * ============================================================================
 */
export default function VideoSurpriseSection({ onVideoPlayStart }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [hasVideoFile, setHasVideoFile] = useState(Boolean(VIDEO_SURPRISE.videoSrc));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [placeholderNotice, setPlaceholderNotice] = useState(false);

  const togglePlay = () => {
    if (!hasVideoFile) {
      setPlaceholderNotice(true);
      fireBlueConfetti({ x: 0.5, y: 0.55 });
      setTimeout(() => setPlaceholderNotice(false), 3200);
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      onVideoPlayStart?.();
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const vid = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const handleSeek = (e) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  const handleFullscreen = () => {
    const el = containerRef.current || videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (videoRef.current?.webkitEnterFullscreen) {
      videoRef.current.webkitEnterFullscreen();
    }
  };

  return (
    <section
      id="video"
      className="section-shell"
      style={{
        background:
          'linear-gradient(165deg, #dbeafe 0%, #1e3a8a 18%, #0f172a 55%, #172554 88%, #dbeafe 100%)',
        color: '#ffffff',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Ambient Glowing Cinema Spotlights */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '12%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '620px',
          height: '420px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.24) 0%, rgba(37,99,235,0.08) 55%, transparent 75%)',
          filter: 'blur(26px)',
          pointerEvents: 'none',
        }}
      />

      {/* Floating Hearts Around Video */}
      {SURROUNDING_HEARTS.map((h) => (
        <motion.div
          key={h.id}
          aria-hidden="true"
          animate={{ y: [0, -14, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 4.2, delay: h.delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: h.top,
            left: h.left,
            right: h.right,
            fontSize: `${h.size}px`,
            opacity: 0.72,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          💙
        </motion.div>
      ))}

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
              background: 'rgba(30, 58, 138, 0.78)',
              color: '#bae6fd',
              borderColor: 'rgba(125, 211, 252, 0.45)',
            }}
          >
            <Film size={14} />
            {VIDEO_SURPRISE.kicker}
          </span>

          <h2
            className="section-heading"
            style={{
              color: '#ffffff',
              textShadow: '0 8px 30px rgba(56, 189, 248, 0.35)',
            }}
          >
            {VIDEO_SURPRISE.heading}
          </h2>

          <p className="section-subtitle" style={{ color: '#dbeafe', fontSize: '1.1rem' }}>
            {VIDEO_SURPRISE.subtitle}
          </p>
        </motion.div>

        {/* Cinematic Premiere Video Frame */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          style={{
            maxWidth: '880px',
            margin: '0 auto',
            position: 'relative',
          }}
        >
          {/* Animated Sparkles on Frame Corners */}
          <motion.span
            aria-hidden="true"
            animate={{ rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '-18px',
              left: '-14px',
              color: '#7dd3fc',
              zIndex: 5,
            }}
          >
            <Sparkles size={28} />
          </motion.span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: [0, -20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3.4, repeat: Infinity }}
            style={{
              position: 'absolute',
              bottom: '-18px',
              right: '-14px',
              color: '#bae6fd',
              zIndex: 5,
            }}
          >
            <Sparkles size={28} />
          </motion.span>

          {/* Outer Glowing Cinema Card */}
          <div
            ref={containerRef}
            className="silver-shimmer-border"
            style={{
              borderRadius: '28px',
              overflow: 'hidden',
              background:
                'linear-gradient(155deg, rgba(15, 23, 42, 0.96) 0%, rgba(30, 58, 138, 0.94) 100%)',
              boxShadow:
                '0 28px 70px -12px rgba(2, 6, 23, 0.72), 0 0 42px rgba(56, 189, 248, 0.34)',
              border: '2px solid rgba(147, 197, 253, 0.55)',
            }}
          >
            {/* Top Film Strip Decoration */}
            <FilmPerforations />

            {/* Responsive Cinema Stage */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: hasVideoFile ? '16 / 9' : undefined,
                minHeight: hasVideoFile ? undefined : 'clamp(300px, 45vw, 480px)',
                padding: hasVideoFile ? 0 : '22px 14px',
                background:
                  'radial-gradient(circle at 50% 45%, #1e3a8a 0%, #0f172a 78%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {hasVideoFile ? (
                <>
                  <video
                    ref={videoRef}
                    src={VIDEO_SURPRISE.videoSrc}
                    playsInline
                    preload="metadata"
                    onClick={togglePlay}
                    onLoadedMetadata={(e) => {
                      setDuration(e.currentTarget.duration || 0);
                      e.currentTarget.volume = volume;
                    }}
                    onTimeUpdate={(e) =>
                      setCurrentTime(e.currentTarget.currentTime || 0)
                    }
                    onEnded={() => setIsPlaying(false)}
                    onError={() => setHasVideoFile(false)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      cursor: 'pointer',
                      background: '#020617',
                    }}
                  />

                  {/* Center Play Overlay when Paused */}
                  <AnimatePresence>
                    {!isPlaying && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        onClick={togglePlay}
                        aria-label="Play birthday surprise video"
                        style={{
                          position: 'absolute',
                          width: '82px',
                          height: '82px',
                          borderRadius: '50%',
                          border: '2px solid rgba(255,255,255,0.85)',
                          background:
                            'linear-gradient(135deg, rgba(56,189,248,0.92), rgba(37,99,235,0.95))',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow:
                            '0 0 36px rgba(56, 189, 248, 0.7), 0 12px 26px rgba(0,0,0,0.45)',
                          zIndex: 3,
                        }}
                      >
                        <Play size={34} style={{ marginLeft: '4px' }} />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                /* Premiere Placeholder when MP4 is not uploaded yet */
                <div
                  style={{
                    padding: '24px',
                    textAlign: 'center',
                    maxWidth: '540px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '5px 14px',
                      borderRadius: '999px',
                      background: 'rgba(255, 255, 255, 0.12)',
                      border: '1px solid rgba(186, 230, 253, 0.35)',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: '#7dd3fc',
                    }}
                  >
                    <Clapperboard size={14} />
                    <span>PREMIERE EDITION • AKRUTI • TANAY • SHRI • INSIYAH</span>
                  </div>

                  {/* Center Glowing Play Button */}
                  <motion.button
                    type="button"
                    onClick={togglePlay}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      boxShadow: [
                        '0 0 22px rgba(56,189,248,0.55)',
                        '0 0 42px rgba(56,189,248,0.9)',
                        '0 0 22px rgba(56,189,248,0.55)',
                      ],
                    }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    aria-label="Play video preview"
                    style={{
                      width: '78px',
                      height: '78px',
                      borderRadius: '50%',
                      border: '2px solid rgba(255,255,255,0.85)',
                      background:
                        'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      margin: '4px 0',
                    }}
                  >
                    <Play size={32} style={{ marginLeft: '4px' }} />
                  </motion.button>

                  <h3
                    className="font-serif-display"
                    style={{
                      margin: 0,
                      fontSize: 'clamp(1.2rem, 2.8vw, 1.78rem)',
                      fontWeight: 800,
                      color: '#ffffff',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {VIDEO_SURPRISE.placeholderTitle}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '1.02rem',
                      color: '#bae6fd',
                      fontWeight: 600,
                    }}
                  >
                    {VIDEO_SURPRISE.placeholderSubtitle}
                  </p>

                  <AnimatePresence>
                    {placeholderNotice && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        style={{
                          padding: '8px 14px',
                          borderRadius: '12px',
                          background: 'rgba(255, 255, 255, 0.14)',
                          border: '1px solid rgba(186, 230, 253, 0.45)',
                          fontSize: '0.8rem',
                          color: '#f8fafc',
                        }}
                      >
                        🎬 Drop your video at{' '}
                        <code style={{ color: '#7dd3fc', fontWeight: 700 }}>
                          public/videos/saraswati-birthday.mp4
                        </code>{' '}
                        and it will play right here automatically!
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Custom Video Player Control Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 18px',
                background: 'rgba(15, 23, 42, 0.92)',
                borderTop: '1px solid rgba(147, 197, 253, 0.25)',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid rgba(125,211,252,0.4)',
                  background: 'linear-gradient(135deg, #2563eb, #0284c7)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
              </button>

              {/* Progress / Seek Bar */}
              <div
                style={{
                  flex: 1,
                  minWidth: '140px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <input
                  type="range"
                  aria-label="Video timeline"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={hasVideoFile ? currentTime : 0}
                  disabled={!hasVideoFile}
                  onChange={handleSeek}
                  style={{
                    width: '100%',
                    accentColor: '#38bdf8',
                    cursor: hasVideoFile ? 'pointer' : 'not-allowed',
                  }}
                />
                <span
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: '#cbd5e1',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {hasVideoFile
                    ? `${formatTime(currentTime)} / ${formatTime(duration)}`
                    : 'Premiere Ready'}
                </span>
              </div>

              {/* Volume + Fullscreen */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#bae6fd',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px',
                  }}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>

                <input
                  type="range"
                  aria-label="Video volume"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  style={{
                    width: '72px',
                    accentColor: '#38bdf8',
                    cursor: 'pointer',
                  }}
                />

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Toggle fullscreen video"
                  title="Fullscreen"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    border: '1px solid rgba(147, 197, 253, 0.32)',
                    background: 'rgba(30, 58, 138, 0.65)',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Maximize size={15} />
                </button>
              </div>
            </div>

            {/* Bottom Film Strip Decoration */}
            <FilmPerforations />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
