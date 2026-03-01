"use client";
import { useState } from "react";

export default function WorkoutForm({ onSave }: { onSave: (data: any) => void }) {
  const [distance, setDistance] = useState("");
  const [strokeRate, setStrokeRate] = useState("");
  const [duration, setDuration] = useState("");
  const [fatigue, setFatigue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      distance: Number(distance),
      strokeRate: Number(strokeRate),
      duration: Number(duration),
      fatigue: Number(fatigue),
      date: new Date().toISOString(),
    });

    setDistance("");
    setStrokeRate("");
    setDuration("");
    setFatigue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input type="number" placeholder="Distance (m)" value={distance} onChange={(e) => setDistance(e.target.value)} />
      <input type="number" placeholder="Stroke Rate" value={strokeRate} onChange={(e) => setStrokeRate(e.target.value)} />
      <input type="number" placeholder="Duration (min)" value={duration} onChange={(e) => setDuration(e.target.value)} />
      <input type="number" placeholder="Fatigue (1-10)" value={fatigue} onChange={(e) => setFatigue(e.target.value)} />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Save Workout</button>
    </form>
  );
}