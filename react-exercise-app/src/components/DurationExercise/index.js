import { useState, useEffect } from "react";

export default function DurationExercise({ name }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const formatTime = () => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>{name}</h1>

      <h2>{formatTime()}</h2>

      {!running && <button onClick={() => setRunning(true)}>Start</button>}
      {running && <button onClick={() => setRunning(false)}>Stop</button>}

      <button
        onClick={() => {
          setRunning(false);
          setSeconds(0);
        }}
        style={{ marginLeft: 10 }}
      >
        Reset
      </button>
    </div>
  );
}
