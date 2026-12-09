import confetti from 'canvas-confetti';

const BLUE_SILVER_PALETTE = [
  '#ffffff',
  '#dbeafe',
  '#93c5fd',
  '#38bdf8',
  '#2563eb',
  '#1e3a8a',
  '#cbd5e1',
];

export function fireBlueConfetti(origin = { x: 0.5, y: 0.6 }) {
  confetti({
    particleCount: 85,
    spread: 80,
    startVelocity: 42,
    origin,
    colors: BLUE_SILVER_PALETTE,
    ticks: 240,
  });
}

export function fireCelebrationBurst() {
  const duration = 2600;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 60,
      origin: { x: 0.08, y: 0.68 },
      colors: BLUE_SILVER_PALETTE,
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 60,
      origin: { x: 0.92, y: 0.68 },
      colors: BLUE_SILVER_PALETTE,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  // Initial central burst
  confetti({
    particleCount: 130,
    spread: 110,
    startVelocity: 50,
    origin: { x: 0.5, y: 0.55 },
    colors: BLUE_SILVER_PALETTE,
    ticks: 300,
  });

  frame();
}
