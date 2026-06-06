import { SIM_DURATION } from '../types';

// Simulation starts at 09:00 race morning
const BASE_HOUR = 9;

function formatTime(secs: number): string {
  const total = BASE_HOUR * 3600 + secs;
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor((total % 3600) / 60);
  const s = Math.floor(total % 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface Props {
  time: number;
  playing: boolean;
  speed: number;
  onTogglePlay: () => void;
  onSetTime: (t: number) => void;
  onSetSpeed: (s: number) => void;
}

const SPEEDS = [15, 30, 60, 120, 300];

export default function Controls({ time, playing, speed, onTogglePlay, onSetTime, onSetSpeed }: Props) {
  return (
    <div className="controls-bar">
      <button className="play-btn" onClick={onTogglePlay} title={playing ? 'Pause' : 'Play'}>
        {playing ? '⏸' : '▶'}
      </button>

      <span className="sim-time">{formatTime(time)}</span>

      <input
        className="time-slider"
        type="range"
        min={0}
        max={SIM_DURATION}
        step={1}
        value={Math.floor(time)}
        onChange={e => onSetTime(Number(e.target.value))}
      />

      <div className="speed-btns">
        {SPEEDS.map(s => (
          <button
            key={s}
            className={`speed-btn ${speed === s ? 'active' : ''}`}
            onClick={() => onSetSpeed(s)}
          >
            {s}×
          </button>
        ))}
      </div>
    </div>
  );
}
