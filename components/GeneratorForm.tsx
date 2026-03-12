"use client";

import { useState } from "react";
import { MEMBERS, MOODS, LANGUAGES, Member, Mood } from "@/lib/constants";

type GeneratorFormProps = {
  onGenerate: (result: {
    title: string;
    message: string;
    quote: string;
    member: Member;
    mood: Mood;
    seat: string;
  }) => void;
  isLoading: boolean;
  setIsLoading: (v: boolean) => void;
};

export default function GeneratorForm({
  onGenerate,
  isLoading,
  setIsLoading,
}: GeneratorFormProps) {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [seat, setSeat] = useState("");
  const [language, setLanguage] = useState("en");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember || !selectedMood || !seat.trim()) {
      setError("Please fill in all fields to generate your memory card.");
      return;
    }
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          member: selectedMember.name,
          mood: selectedMood.value,
          seat: seat.trim(),
          language,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      onGenerate({
        title: data.title,
        message: data.message,
        quote: data.quote,
        member: selectedMember,
        mood: selectedMood,
        seat: seat.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Language */}
      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-3 uppercase tracking-widest">
          Language / Langue / 언어
        </label>
        <div className="flex gap-3">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.value}
              type="button"
              onClick={() => setLanguage(lang.value)}
              className={`flex-1 py-2 px-3 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                language === lang.value
                  ? "border-purple-400 bg-purple-500/30 text-white"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-purple-500/50 hover:text-white"
              }`}
            >
              {lang.flag} {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Member Selection */}
      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-3 uppercase tracking-widest">
          Your Bias (Favorite Member)
        </label>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {MEMBERS.map((member) => (
            <button
              key={member.name}
              type="button"
              onClick={() => setSelectedMember(member)}
              className={`relative flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all duration-200 group ${
                selectedMember?.name === member.name
                  ? "border-transparent scale-105 shadow-lg shadow-purple-500/30"
                  : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
              }`}
              style={
                selectedMember?.name === member.name
                  ? {
                      background: `linear-gradient(135deg, ${member.color}33, ${member.color}66)`,
                      borderColor: member.color,
                    }
                  : {}
              }
            >
              <span className="text-2xl">{member.emoji}</span>
              <span
                className="text-xs font-bold"
                style={
                  selectedMember?.name === member.name
                    ? { color: member.color }
                    : { color: "#9ca3af" }
                }
              >
                {member.name}
              </span>
              {selectedMember?.name === member.name && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-purple-400 rounded-full flex items-center justify-center text-[8px] text-white">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mood Selection */}
      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-3 uppercase tracking-widest">
          How Are You Feeling Right Now?
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {MOODS.map((mood) => (
            <button
              key={mood.value}
              type="button"
              onClick={() => setSelectedMood(mood)}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                selectedMood?.value === mood.value
                  ? "border-purple-400 bg-purple-500/20 text-white"
                  : "border-white/10 bg-white/5 text-gray-300 hover:border-purple-500/40 hover:bg-white/10"
              }`}
            >
              <span className="text-xl">{mood.emoji}</span>
              <span className="text-sm font-medium">{mood.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Seat Input */}
      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-3 uppercase tracking-widest">
          Your Seat / Section
        </label>
        <input
          type="text"
          value={seat}
          onChange={(e) => setSeat(e.target.value)}
          placeholder="e.g. Floor A, Row 3, Seat 12 · Section 204 · GA Pit"
          className="w-full bg-white/5 border-2 border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 transition-colors"
          maxLength={60}
        />
        <p className="mt-1 text-xs text-gray-500">
          This makes your card uniquely yours ✨
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-300 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading || !selectedMember || !selectedMood || !seat.trim()}
        className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
          isLoading || !selectedMember || !selectedMood || !seat.trim()
            ? "bg-white/10 text-gray-500 cursor-not-allowed"
            : "bg-gradient-to-r from-purple-500 to-violet-600 text-white hover:from-purple-400 hover:to-violet-500 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/30"
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-3">
            <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating your memory...
          </span>
        ) : (
          "✨ Generate My Memory Card"
        )}
      </button>
    </form>
  );
}
