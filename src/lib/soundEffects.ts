/**
 * Web Audio API Sound Synthesizer for Cinangka Game Show
 * Works 100% offline without external audio assets.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play Correct Answer Chime (+10 Poin)
 */
export function playCorrectSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    gain.gain.setValueAtTime(0.3, now + idx * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.35);
  });
}

/**
 * Play Wrong Answer Buzzer (Salah)
 */
export function playWrongSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.linearRampToValueAtTime(110, now + 0.4);

  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.4);
}

/**
 * Play Timer Tick
 */
export function playTickSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);

  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.05);
}

/**
 * Play Time's Up Alarm
 */
export function playTimesUpSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(880, now + i * 0.15);

    gain.gain.setValueAtTime(0.2, now + i * 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + i * 0.15);
    osc.stop(now + i * 0.15 + 0.12);
  }
}

/**
 * Play Celebration Winner Fanfare
 */
export function playWinnerFanfare() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const melody = [
    { freq: 523.25, duration: 0.2, delay: 0 },
    { freq: 659.25, duration: 0.2, delay: 0.2 },
    { freq: 783.99, duration: 0.2, delay: 0.4 },
    { freq: 1046.50, duration: 0.6, delay: 0.6 },
    { freq: 880.00, duration: 0.3, delay: 1.2 },
    { freq: 1046.50, duration: 0.8, delay: 1.5 }
  ];

  melody.forEach(item => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(item.freq, now + item.delay);

    gain.gain.setValueAtTime(0.35, now + item.delay);
    gain.gain.exponentialRampToValueAtTime(0.001, now + item.delay + item.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + item.delay);
    osc.stop(now + item.delay + item.duration);
  });
}

/**
 * Synth Audio Player for Tebak Lagu (plays 5-second national song melody snippet)
 */
let songSynthStopFunc: (() => void) | null = null;

export function stopSongMelody() {
  if (songSynthStopFunc) {
    songSynthStopFunc();
    songSynthStopFunc = null;
  }
}

export function playSongMelody(songKey: string, onEnded?: () => void, isFullLength: boolean = false) {
  stopSongMelody();

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  let activeOscillators: OscillatorNode[] = [];

  // Default national tune snippets
  const snippetMelodies: Record<string, Array<{ freq: number; dur: number; del: number }>> = {
    'hari-merdeka': [
      { freq: 392.00, dur: 0.3, del: 0 },   // Sol
      { freq: 392.00, dur: 0.3, del: 0.3 }, // Sol
      { freq: 392.00, dur: 0.3, del: 0.6 }, // Sol
      { freq: 261.63, dur: 0.5, del: 0.9 }, // Do (Tujuh belas agustus tahun empat lima)
      { freq: 329.63, dur: 0.4, del: 1.4 },
      { freq: 392.00, dur: 0.4, del: 1.8 },
      { freq: 523.25, dur: 0.8, del: 2.2 },
      { freq: 493.88, dur: 0.4, del: 3.0 },
      { freq: 440.00, dur: 0.4, del: 3.4 },
      { freq: 392.00, dur: 0.8, del: 3.8 }
    ],
    'halo-halo-bandung': [
      { freq: 329.63, dur: 0.4, del: 0 },
      { freq: 392.00, dur: 0.4, del: 0.4 },
      { freq: 523.25, dur: 0.6, del: 0.8 },
      { freq: 523.25, dur: 0.4, del: 1.4 },
      { freq: 493.88, dur: 0.4, del: 1.8 },
      { freq: 440.00, dur: 0.4, del: 2.2 },
      { freq: 392.00, dur: 0.8, del: 2.6 },
      { freq: 329.63, dur: 0.4, del: 3.4 },
      { freq: 392.00, dur: 0.6, del: 3.8 }
    ],
    'garuda-pancasila': [
      { freq: 261.63, dur: 0.3, del: 0 },
      { freq: 261.63, dur: 0.3, del: 0.3 },
      { freq: 329.63, dur: 0.3, del: 0.6 },
      { freq: 329.63, dur: 0.3, del: 0.9 },
      { freq: 392.00, dur: 0.6, del: 1.2 },
      { freq: 392.00, dur: 0.6, del: 1.8 },
      { freq: 523.25, dur: 0.8, del: 2.4 },
      { freq: 440.00, dur: 0.4, del: 3.2 },
      { freq: 392.00, dur: 0.8, del: 3.6 }
    ],
    'indonesia-raya': [
      { freq: 392.00, dur: 0.4, del: 0 },
      { freq: 440.00, dur: 0.4, del: 0.4 },
      { freq: 392.00, dur: 0.4, del: 0.8 },
      { freq: 329.63, dur: 0.6, del: 1.2 },
      { freq: 261.63, dur: 0.6, del: 1.8 },
      { freq: 293.66, dur: 0.4, del: 2.4 },
      { freq: 329.63, dur: 0.4, del: 2.8 },
      { freq: 392.00, dur: 0.8, del: 3.2 }
    ],
    'default': [
      { freq: 440, dur: 0.4, del: 0 },
      { freq: 554.37, dur: 0.4, del: 0.4 },
      { freq: 659.25, dur: 0.4, del: 0.8 },
      { freq: 880, dur: 0.8, del: 1.2 },
      { freq: 659.25, dur: 0.4, del: 2.0 },
      { freq: 880, dur: 1.0, del: 2.4 }
    ]
  };

  let baseMelody = snippetMelodies[songKey] || snippetMelodies['default'];

  // If full length requested, extend melody sequence by chaining phrases
  let melody = [...baseMelody];
  if (isFullLength) {
    const totalBaseTime = baseMelody[baseMelody.length - 1].del + baseMelody[baseMelody.length - 1].dur + 0.5;
    // Repeat sequence 3 times with pitch variation to simulate full song chorus
    for (let loop = 1; loop <= 3; loop++) {
      const offset = loop * totalBaseTime;
      const loopMelody = baseMelody.map(item => ({
        freq: item.freq * (loop === 2 ? 1.0 : 1.0),
        dur: item.dur,
        del: item.del + offset
      }));
      melody = melody.concat(loopMelody);
    }
  }

  const lastNote = melody[melody.length - 1];
  const totalDurationMs = (lastNote.del + lastNote.dur + 0.5) * 1000;

  melody.forEach(item => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(item.freq, now + item.del);

    gain.gain.setValueAtTime(0.3, now + item.del);
    gain.gain.exponentialRampToValueAtTime(0.001, now + item.del + item.dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + item.del);
    osc.stop(now + item.del + item.dur);

    activeOscillators.push(osc);
  });

  songSynthStopFunc = () => {
    activeOscillators.forEach(o => {
      try { o.stop(); } catch {}
    });
  };

  const timer = setTimeout(() => {
    if (onEnded) onEnded();
  }, totalDurationMs);

  const prevStop = songSynthStopFunc;
  songSynthStopFunc = () => {
    clearTimeout(timer);
    if (prevStop) prevStop();
  };
}
