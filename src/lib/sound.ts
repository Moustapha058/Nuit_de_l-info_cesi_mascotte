export type SoundEffect = 'pop' | 'xp' | 'levelUp' | 'error';

let audioCtx: AudioContext | null = null;
let audioUnlocked = false;
let unlockListenerBound = false;

function hasUserGesture(): boolean {
  if (audioUnlocked) return true;
  if (typeof navigator === 'undefined') return false;

  const nav = navigator as Navigator & {
    userActivation?: { hasBeenActive?: boolean; isActive?: boolean };
  };
  if (nav.userActivation?.isActive || nav.userActivation?.hasBeenActive) {
    audioUnlocked = true;
    return true;
  }
  return false;
}

function bindUnlockListeners(): void {
  if (unlockListenerBound || typeof window === 'undefined') return;
  unlockListenerBound = true;

  const markUnlocked = () => {
    audioUnlocked = true;
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
  };

  window.addEventListener('pointerdown', markUnlocked, { once: true, passive: true });
  window.addEventListener('keydown', markUnlocked, { once: true, passive: true });
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  bindUnlockListeners();
  if (!hasUserGesture()) {
    return null;
  }

  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  options: {
    startFreq: number;
    endFreq?: number;
    duration: number;
    delay?: number;
    gain?: number;
    type?: OscillatorType;
  }
): void {
  const {
    startFreq,
    endFreq = startFreq,
    duration,
    delay = 0,
    gain = 0.04,
    type = 'sine',
  } = options;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, now);
  if (endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      now + duration
    );
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

function dispatchEffect(ctx: AudioContext, effect: SoundEffect): void {
  switch (effect) {
    case 'pop':
      playTone(ctx, {
        startFreq: 360,
        endFreq: 580,
        duration: 0.075,
        gain: 0.035,
        type: 'sine',
      });
      break;

    case 'xp':
      playTone(ctx, {
        startFreq: 587.33,
        duration: 0.09,
        delay: 0,
        gain: 0.035,
        type: 'sine',
      });
      playTone(ctx, {
        startFreq: 880,
        duration: 0.14,
        delay: 0.06,
        gain: 0.04,
        type: 'sine',
      });
      break;

    case 'levelUp':
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        playTone(ctx, {
          startFreq: freq,
          duration: idx === 3 ? 0.22 : 0.1,
          delay: idx * 0.065,
          gain: 0.042,
          type: 'triangle',
        });
      });
      break;

    case 'error':
      playTone(ctx, {
        startFreq: 250,
        endFreq: 185,
        duration: 0.15,
        gain: 0.035,
        type: 'triangle',
      });
      break;
  }
}

/**
 * Joue un micro-son synthétisé via Web Audio API sans aucun fichier externe.
 * Respecte strictement `isMuted` et les politiques d'autoplay navigateur.
 */
export function playMascotSound(effect: SoundEffect, isMuted: boolean): void {
  if (isMuted) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          if (ctx.state === 'running') {
            dispatchEffect(ctx, effect);
          }
        })
        .catch(() => {});
      return;
    }

    if (ctx.state === 'running') {
      dispatchEffect(ctx, effect);
    }
  } catch {
    // Ignore silencieusement toute erreur audio navigateur
  }
}

/**
 * Débloque/reprend explicitement l'AudioContext lors d'un clic utilisateur
 * et joue un bip doux de confirmation.
 */
export function resumeAndConfirmAudio(): void {
  if (typeof window === 'undefined') return;
  audioUnlocked = true;

  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }

    const playConfirm = (ctx: AudioContext) => {
      playTone(ctx, {
        startFreq: 520,
        endFreq: 680,
        duration: 0.09,
        gain: 0.04,
        type: 'sine',
      });
    };

    if (audioCtx.state === 'suspended') {
      void audioCtx
        .resume()
        .then(() => {
          if (audioCtx && audioCtx.state === 'running') {
            playConfirm(audioCtx);
          }
        })
        .catch(() => {});
      return;
    }

    if (audioCtx.state === 'running') {
      playConfirm(audioCtx);
    }
  } catch {
    // Ignore silencieusement toute erreur audio navigateur
  }
}
