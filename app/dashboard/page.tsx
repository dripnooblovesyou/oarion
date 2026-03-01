"use client";
import { useEffect, useState } from "react";
import WorkoutForm from "@/components/WorkoutForm";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Dashboard() {
  const [workouts, setWorkouts] = useState<any[]>([]);

  // Fetch workouts from Firebase
  useEffect(() => {
    const fetchWorkouts = async () => {
      const snapshot = await getDocs(collection(db, "workouts"));
      setWorkouts(snapshot.docs.map(doc => doc.data()));
    };
    fetchWorkouts();
  }, []);

  // Save workout to backend API
  const saveWorkout = async (data: any) => {
    const res = await fetch("/api/workouts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    console.log("Saved workout:", result);

    // Refresh the workout list after saving
    const snapshot = await getDocs(collection(db, "workouts"));
    setWorkouts(snapshot.docs.map(doc => doc.data()));
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome, Athlete</h1>

      {/* Workout form */}
      <WorkoutForm onSave={saveWorkout} />

      {/* Display logged workouts */}
      <h2 className="text-xl mt-4">Your Workouts:</h2>
      <ul className="mt-2 space-y-1">
        {workouts.map((w, idx) => (
          <li key={idx} className="border p-2 rounded">
            <strong>{new Date(w.date).toLocaleDateString()}</strong> – {w.distance}m @ {w.strokeRate} SR, {w.duration} min, Fatigue: {w.fatigue}
          </li>
        ))}
      </ul>
    </div>
  );
}