import { useCallback, useEffect, useRef, useState } from 'react';
import { SIM_DURATION } from '../types';

interface SimState {
  time: number;
  playing: boolean;
  speed: number;
}

export function useSimulation() {
  const [state, setState] = useState<SimState>({ time: 0, playing: true, speed: 60 });
  const rafRef = useRef<number>();
  const prevTsRef = useRef<number>();

  const tick = useCallback((ts: number) => {
    setState(s => {
      if (!s.playing) return s;
      const dt = prevTsRef.current != null ? (ts - prevTsRef.current) / 1000 : 0;
      prevTsRef.current = ts;
      const newTime = (s.time + dt * s.speed) % SIM_DURATION;
      return { ...s, time: newTime };
    });
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [tick]);

  const togglePlay = useCallback(() => {
    prevTsRef.current = undefined;
    setState(s => ({ ...s, playing: !s.playing }));
  }, []);

  const setTime = useCallback((t: number) => {
    prevTsRef.current = undefined;
    setState(s => ({ ...s, time: t }));
  }, []);

  const setSpeed = useCallback((spd: number) => {
    setState(s => ({ ...s, speed: spd }));
  }, []);

  return { ...state, togglePlay, setTime, setSpeed };
}
