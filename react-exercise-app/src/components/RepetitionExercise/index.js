import { useState } from "react";

export default function RepetitionExercise({ name }) {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h1>{name}</h1>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>Add Rep</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: 10 }}>
        Reset
      </button>
    </div>
  );
}
