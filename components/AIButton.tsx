"use client";

export default function AIButton() {
  const getRecommendation = async () => {
    const res = await fetch("/api/aiRecommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workouts: "latest workout data here" }),
    });
    const data = await res.json();
    alert("AI Suggestion: " + data.recommendation);
  };

  return (
    <button onClick={getRecommendation} className="bg-green-500 text-white p-2 rounded mt-2">
      Get AI Recovery Recommendation
    </button>
  );
}