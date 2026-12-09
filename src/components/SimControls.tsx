import { useSimControls } from "../state/contexts";

const SPEEDS = [1, 5, 20];

export function SimControls() {
  const { isPaused, setIsPaused, timeScale, setTimeScale } = useSimControls();

  return (
    <div className="chips" role="group" aria-label="Simulation controls">
      <button
        type="button"
        className="chip"
        onClick={() => setIsPaused(!isPaused)}
      >
        {isPaused ? "Play" : "Pause"}
      </button>
      {SPEEDS.map((speed) => (
        <button
          key={speed}
          type="button"
          className="chip"
          aria-pressed={timeScale === speed}
          onClick={() => setTimeScale(speed)}
        >
          {speed}x
        </button>
      ))}
    </div>
  );
}
