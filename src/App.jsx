import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import {
  BIRTHDAY_CONFIG,
  RANDOM_SURPRISE_MESSAGES,
} from './data/birthdayConfig';
import { musicPlayer } from './utils/musicPlayer';
import { fireBlueConfetti } from './utils/confetti';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import FloatingMusicPlayer from './components/FloatingMusicPlayer';
import HeroSection from './components/HeroSection';
import QueenSection from './components/QueenSection';
import RoastSection from './components/RoastSection';
import VideoSurpriseSection from './components/VideoSurpriseSection';
import CreatorsSection from './components/CreatorsSection';
import MemoryLaneSection from './components/MemoryLaneSection';
import EnvelopeSection from './components/EnvelopeSection';
import CakeSection from './components/CakeSection';
import FinaleSection from './components/FinaleSection';

function getBirthdayCountdown() {
  const now = new Date();
  const monthIdx = BIRTHDAY_CONFIG.birthdayMonth - 1; // 11 = December
  const day = BIRTHDAY_CONFIG.birthdayDay;

  if (now.getMonth() === monthIdx && now.getDate() === day) {
    return {
      isBirthdayToday: true,
      targetYear: now.getFullYear(),
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  let targetYear = now.getFullYear();
  let target = new Date(targetYear, monthIdx, day, 0, 0, 0);
  if (now > target) {
    targetYear += 1;
    target = new Date(targetYear, monthIdx, day, 0, 0, 0);
  }

  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    isBirthdayToday: false,
    targetYear,
    days,
    hours,
    minutes,
    seconds,
  };
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [countdown, setCountdown] = useState(() => getBirthdayCountdown());
  const [surpriseToast, setSurpriseToast] = useState(null);
  const [lastMsgIndex, setLastMsgIndex] = useState(-1);

  useEffect(() => {
    if (BIRTHDAY_CONFIG.customAudioPath) {
      musicPlayer.configureCustomTrack(BIRTHDAY_CONFIG.customAudioPath);
    }

    const unsubscribe = musicPlayer.subscribe(({ isPlaying, isMuted }) => {
      setIsMusicPlaying(isPlaying);
      setIsMusicMuted(isMuted);
    });

    const loaderTimer = setTimeout(() => setIsLoading(false), 650);
    const countdownTimer = setInterval(() => {
      setCountdown(getBirthdayCountdown());
    }, 1000);

    return () => {
      unsubscribe();
      clearTimeout(loaderTimer);
      clearInterval(countdownTimer);
      musicPlayer.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    setHasInteracted(true);
    musicPlayer.toggle();
  };

  const handleToggleMute = () => {
    setHasInteracted(true);
    musicPlayer.toggleMute();
  };

  const handleStartSurprise = () => {
    setHasInteracted(true);
    musicPlayer.playChime();
    // Start continuous Happy Birthday instrumental on first interaction if not already started
    if (!musicPlayer.isPlaying) {
      musicPlayer.start();
    }
  };

  const handleVideoPlayStart = () => {
    // Pause background tune smoothly when she watches the group video
    if (musicPlayer.isPlaying) {
      musicPlayer.pause();
    }
  };

  const handleTriggerSurprise = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
    let nextIdx = Math.floor(Math.random() * RANDOM_SURPRISE_MESSAGES.length);
    if (RANDOM_SURPRISE_MESSAGES.length > 1 && nextIdx === lastMsgIndex) {
      nextIdx = (nextIdx + 1) % RANDOM_SURPRISE_MESSAGES.length;
    }
    setLastMsgIndex(nextIdx);
    setSurpriseToast(RANDOM_SURPRISE_MESSAGES[nextIdx]);
    fireBlueConfetti({ x: 0.82, y: 0.2 });
  };

  const countdownBadge = countdown.isBirthdayToday
    ? 'Today!'
    : `${countdown.days}d ${String(countdown.hours).padStart(2, '0')}h`;

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Dreamy Loading Splash */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background:
                'linear-gradient(150deg, #dbeafe 0%, #eff6ff 50%, #bae6fd 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              padding: '20px',
              textAlign: 'center',
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.18, 1], rotate: [0, 6, -6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{
                fontSize: '3.2rem',
                filter: 'drop-shadow(0 8px 18px rgba(225, 29, 72, 0.42))',
              }}
            >
              ❤️
            </motion.div>
            <div
              className="font-serif-display"
              style={{
                fontSize: '1.55rem',
                fontWeight: 800,
                color: '#1e3a8a',
                letterSpacing: '0.06em',
              }}
            >
              LOADING SARASWATI.EXE...
            </div>
            <div
              style={{
                fontSize: '0.9rem',
                color: '#2563eb',
                fontWeight: 600,
              }}
            >
              Preparing birthday magic, confetti &amp; gentle beizzati ✨
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AmbientBackground />

      <Navbar
        isMusicPlaying={isMusicPlaying}
        isMusicMuted={isMusicMuted}
        onToggleMusic={handleToggleMusic}
        onTriggerSurprise={handleTriggerSurprise}
        countdownBadge={countdownBadge}
      />

      {/* Persistent Floating Music Control Pill with Visualizer */}
      <FloatingMusicPlayer
        isPlaying={isMusicPlaying}
        isMuted={isMusicMuted}
        onTogglePlay={handleToggleMusic}
        onToggleMute={handleToggleMute}
      />

      {/* Random Funny Birthday Surprise Toast */}
      <AnimatePresence>
        {surpriseToast && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: '82px',
              right: '18px',
              left: '18px',
              maxWidth: '410px',
              marginLeft: 'auto',
              zIndex: 70,
            }}
          >
            <div
              className="glass-card silver-shimmer-border"
              style={{
                padding: '16px 18px',
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <span
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #2563eb, #38bdf8)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={17} />
              </span>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#2563eb',
                    marginBottom: '4px',
                  }}
                >
                  Mini Birthday Pop-up 💙
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    color: '#0f172a',
                    fontWeight: 600,
                  }}
                >
                  {surpriseToast}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close surprise message"
                onClick={() => setSurpriseToast(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  padding: '2px',
                }}
              >
                <X size={17} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <HeroSection
          countdown={countdown}
          onStartSurprise={handleStartSurprise}
        />
        <QueenSection />
        <RoastSection />
        <VideoSurpriseSection onVideoPlayStart={handleVideoPlayStart} />
        <CreatorsSection />
        <MemoryLaneSection />
        <EnvelopeSection />
        <CakeSection />
      </main>

      <FinaleSection />
    </div>
  );
}
