/**
 * ============================================================================
 * CHEERFUL BIRTHDAY INSTRUMENTAL PLAYER (WEB AUDIO + OPTIONAL CUSTOM MP3)
 * ============================================================================
 * Plays a warm, joyful, medium-tempo Happy Birthday instrumental with
 * gentle chord harmony + celesta/bell melody. Runs as a singleton so music
 * plays continuously across sections without restarting.
 * Supports Play, Pause, and Mute/Unmute, and starts only after interaction.
 * ============================================================================
 */

class BirthdayMusicPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.timerId = null;
    this.stepIndex = 0;
    this.audioEl = null;
    this.customSrc = null;
    this.listeners = new Set();

    // Cheerful medium-tempo Happy Birthday in F major (warm & celebratory ~112 BPM)
    // Each step: melody note (Hz), duration (ms), optional chord frequencies (Hz)
    const F4 = 349.23;
    const G4 = 392.0;
    const A4 = 440.0;
    const Bb4 = 466.16;
    const C5 = 523.25;
    const D5 = 587.33;
    const E5 = 659.25;
    const F5 = 698.46;
    const C4 = 261.63;
    const D4 = 293.66;
    const E4 = 329.63;

    // Warm triads for gentle accompaniment
    const CHORD_F = [174.61, 220.0, 261.63];   // F3 A3 C4
    const CHORD_C7 = [196.0, 233.08, 261.63];  // G3 Bb3 C4 (warm C7 voicing)
    const CHORD_Bb = [174.61, 233.08, 293.66]; // F3 Bb3 D4

    this.melody = [
      // Phrase 1: "Happy Birthday to you"
      { freq: C4, dur: 240, chord: null },
      { freq: C4, dur: 190, chord: null },
      { freq: D4, dur: 430, chord: CHORD_F },
      { freq: C4, dur: 430, chord: null },
      { freq: F4, dur: 430, chord: CHORD_F },
      { freq: E4, dur: 760, chord: CHORD_C7 },

      // Phrase 2: "Happy Birthday to you"
      { freq: C4, dur: 240, chord: null },
      { freq: C4, dur: 190, chord: null },
      { freq: D4, dur: 430, chord: CHORD_C7 },
      { freq: C4, dur: 430, chord: null },
      { freq: G4, dur: 430, chord: CHORD_C7 },
      { freq: F4, dur: 760, chord: CHORD_F },

      // Phrase 3: "Happy Birthday dear Saraswati"
      { freq: C4, dur: 240, chord: null },
      { freq: C4, dur: 190, chord: null },
      { freq: C5, dur: 430, chord: CHORD_F },
      { freq: A4, dur: 430, chord: CHORD_F },
      { freq: F4, dur: 430, chord: CHORD_Bb },
      { freq: E4, dur: 430, chord: null },
      { freq: D4, dur: 760, chord: CHORD_Bb },

      // Phrase 4: "Happy Birthday to you!"
      { freq: Bb4, dur: 240, chord: null },
      { freq: Bb4, dur: 190, chord: null },
      { freq: A4, dur: 430, chord: CHORD_F },
      { freq: F4, dur: 430, chord: CHORD_C7 },
      { freq: G4, dur: 430, chord: CHORD_C7 },
      { freq: F4, dur: 880, chord: CHORD_F },

      // Light joyful turnaround sparkle (C5 -> A4 -> F4)
      { freq: A4, dur: 260, chord: null },
      { freq: C5, dur: 260, chord: CHORD_F },
      { freq: F5, dur: 520, chord: CHORD_F },
    ];
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = { isPlaying: this.isPlaying, isMuted: this.isMuted };
    this.listeners.forEach((fn) => fn(state));
  }

  configureCustomTrack(src) {
    this.customSrc = src;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(
          this.isMuted ? 0 : 0.9,
          this.ctx.currentTime
        );
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playMelodyNote(freq, durationMs) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const durSec = durationMs / 1000;

    // Warm celesta / electric-piano voice
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);

    overtoneGain.gain.setValueAtTime(0.18, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + durSec * 0.9);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.095, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.032, now + durSec * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.14);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durSec + 0.16);
    overtone.stop(now + durSec + 0.16);
  }

  playChord(freqs, durationMs) {
    if (!this.ctx || !this.masterGain || !this.isPlaying || !freqs) return;

    const now = this.ctx.currentTime;
    const durSec = Math.max(0.45, durationMs / 1000);

    freqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.024, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.25);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + durSec + 0.28);
    });
  }

  playChime() {
    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => {
          if (!this.ctx || !this.masterGain) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(n, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.055, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + 0.45);
        }, idx * 75);
      });
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  scheduleNextStep() {
    if (!this.isPlaying) return;
    const step = this.melody[this.stepIndex % this.melody.length];
    this.playMelodyNote(step.freq, step.dur);
    if (step.chord) {
      this.playChord(step.chord, step.dur * 1.4);
    }

    this.stepIndex = (this.stepIndex + 1) % this.melody.length;
    const gap = this.stepIndex === 0 ? 480 : 35;
    this.timerId = setTimeout(
      () => this.scheduleNextStep(),
      step.dur + gap
    );
  }

  start() {
    if (this.isPlaying) return true;
    if (this.customSrc) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.customSrc);
          this.audioEl.loop = true;
          this.audioEl.volume = this.isMuted ? 0 : 0.45;
        }
        this.audioEl.play().catch(() => {});
        this.isPlaying = true;
        this.notify();
        return true;
      } catch {
        // Fallback to Web Audio
      }
    }

    this.ensureContext();
    if (!this.ctx) return false;
    this.isPlaying = true;
    this.scheduleNextStep();
    this.notify();
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.notify();
  }

  stop() {
    this.pause();
    this.stepIndex = 0;
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.9,
        this.ctx.currentTime,
        0.04
      );
    }
    if (this.audioEl) {
      this.audioEl.volume = this.isMuted ? 0 : 0.45;
    }
    this.notify();
    return this.isMuted;
  }
}

export const musicPlayer = new BirthdayMusicPlayer();
