import { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

function App() {
  const [currentExercise, setCurrentExercise] = useState(null);

  const exercises = [
    { name: "Push Ups", type: "repetition" },
    { name: "Running", type: "duration" },
    { name: "Plank", type: "duration" }
  ];

  if (currentExercise) {
    const { name, type } = currentExercise;

    return type === "repetition" ? (
      <RepetitionExercise name={name} />
    ) : (
      <DurationExercise name={name} />
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Exercise Menu</h1>
      {exercises.map((ex) => (
        <button
          key={ex.name}
          onClick={() => setCurrentExercise(ex)}
          style={{ display: "block", margin: "10px 0" }}
        >
          {ex.name}
        </button>
      ))}
    </div>
  );
}

export default App;

