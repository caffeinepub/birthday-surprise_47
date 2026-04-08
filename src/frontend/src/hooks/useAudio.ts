import { useCallback, useRef, useState } from "react";

// Gentle birthday-themed melody using Web Audio API
function createBirthdayMelody(ctx: AudioContext): AudioBufferSourceNode {
  const sampleRate = ctx.sampleRate;
  const duration = 8;
  const buffer = ctx.createBuffer(1, sampleRate * duration, sampleRate);
  const data = buffer.getChannelData(0);

  // Simple pentatonic arpeggio: C4 E4 G4 A4 C5 pattern
  const notes = [261.63, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63];
  const noteDuration = duration / notes.length;

  for (let i = 0; i < data.length; i++) {
    const t = i / sampleRate;
    const noteIndex = Math.floor(t / noteDuration) % notes.length;
    const freq = notes[noteIndex];
    const localT = t % noteDuration;
    const envelope =
      localT < 0.05
        ? localT / 0.05
        : localT > noteDuration - 0.1
          ? (noteDuration - localT) / 0.1
          : 1;
    data[i] = Math.sin(2 * Math.PI * freq * t) * envelope * 0.15;
    // Add a soft harmonic
    data[i] += Math.sin(2 * Math.PI * freq * 2 * t) * envelope * 0.04;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

export function useAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const startedRef = useRef(false);

  const start = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    try {
      const ctx = new AudioContext();
      ctxRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 2);
      gain.connect(ctx.destination);
      gainRef.current = gain;

      const source = createBirthdayMelody(ctx);
      source.connect(gain);
      source.start();
      sourceRef.current = source;
      setIsPlaying(true);
    } catch {
      // AudioContext may be blocked; silently ignore
    }
  }, []);

  const toggle = useCallback(() => {
    if (!ctxRef.current || !gainRef.current) return;
    if (isPlaying) {
      gainRef.current.gain.linearRampToValueAtTime(
        0,
        ctxRef.current.currentTime + 0.5,
      );
      setIsPlaying(false);
    } else {
      gainRef.current.gain.linearRampToValueAtTime(
        0.6,
        ctxRef.current.currentTime + 0.5,
      );
      setIsPlaying(true);
    }
  }, [isPlaying]);

  return { start, toggle, isPlaying };
}
