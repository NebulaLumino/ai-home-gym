"use client";

import { useState } from "react";

export default function HomeGymPage() {
  const [form, setForm] = useState({
    unavailableEquipment: "",
    budget: "",
    space: "",
    goals: "",
    fitnessLevel: "intermediate",
    preferredWorkouts: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(255, 70%, 60%)" }}>
            Gym Equipment Alternatives & Home Workout Adapter
          </h1>
          <p className="text-gray-400 text-lg">
            Get equivalent home exercises for unavailable gym equipment and a minimal home gym setup recommendation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Unavailable Gym Equipment</label>
            <textarea
              required
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400 transition-colors"
              rows={2}
              placeholder="e.g. Barbell, cable machine, leg press, lat pulldown, squat rack..."
              value={form.unavailableEquipment}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Budget for Home Equipment ($)</label>
              <select
                name="budget"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400 transition-colors"
                value={form.budget}
                onChange={handleChange}
              >
                <option value="">Select...</option>
                <option value="100">Under $100</option>
                <option value="300">$100 - $300</option>
                <option value="500">$300 - $500</option>
                <option value="1000">$500 - $1,000</option>
                <option value="2000">$1,000+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Fitness Level</label>
              <select
                name="fitnessLevel"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400 transition-colors"
                value={form.fitnessLevel}
                onChange={handleChange}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Available Space</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400 transition-colors"
              rows={2}
              placeholder="e.g. Small bedroom, garage 2-car, spare room, apartment living room..."
              value={form.space}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Training Goals</label>
            <textarea
              required
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400 transition-colors"
              rows={2}
              placeholder="e.g. Build muscle, maintain fitness, weight loss, increase strength, train for Spartan race..."
              value={form.goals}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Workout Styles</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400 transition-colors"
              rows={2}
              placeholder="e.g. Bodyweight only, dumbbells, kettlebell, love HIIT, want to do powerlifting..."
              value={form.preferredWorkouts}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(255, 70%, 60%)" }}
          >
            {loading ? "Generating Home Gym Plan..." : "Generate Home Gym Alternatives"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Home Gym Setup & Exercise Alternatives</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Home workouts can be highly effective with the right program. Start with minimal equipment and add based on your training needs.
        </p>
      </div>
    </div>
  );
}
