/**
 * THE GOLDEN CHAPTER — Gentle Web Audio Chimes
 * Zero-dependency synthesized music-box / harp tones (respects user mute toggle).
 */

window.GoldenAudio = (() => {
  let ctx = null;
  let enabled = false;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, delay = 0, duration = 0.85, gainPeak = 0.055, type = 'sine') {
    if (!enabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) {
        ensureContext();
        playTone(659.25, 0, 0.55, 0.045);
        playTone(880, 0.12, 0.7, 0.04);
      }
      return enabled;
    },
    enableOnFirstGesture() {
      // Keeps mute preference respectful; only activates if toggled on by user.
      if (enabled) ensureContext();
    },
    playEnvelopeOpen() {
      playTone(523.25, 0, 0.9, 0.045);
      playTone(659.25, 0.14, 0.9, 0.045);
      playTone(783.99, 0.28, 1.1, 0.045);
      playTone(1046.5, 0.45, 1.4, 0.04);
    },
    playSparkle() {
      playTone(880, 0, 0.45, 0.035);
      playTone(1174.66, 0.08, 0.55, 0.03);
    },
    playCountdownTick(step) {
      const freq = step === 3 ? 523.25 : step === 2 ? 587.33 : 659.25;
      playTone(freq, 0, 0.75, 0.05);
    },
    playRevealChord() {
      [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, idx) => {
        playTone(f, idx * 0.09, 1.6, 0.045);
      });
    },
    playPageTurn() {
      playTone(440, 0, 0.6, 0.03);
      playTone(587.33, 0.1, 0.8, 0.032);
    }
  };
})();
