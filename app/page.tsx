"use client";

import { useState, useCallback } from "react";
import GeneratorForm from "@/components/GeneratorForm";
import MemoryCard from "@/components/MemoryCard";
import ShareButtons from "@/components/ShareButtons";
import { Member, Mood } from "@/lib/constants";

type CardData = {
  title: string;
  message: string;
  quote: string;
  member: Member;
  mood: Mood;
  seat: string;
};

export default function Home() {
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);

  const handleGenerate = (result: CardData) => {
    setCardData(result);
    setCanvasEl(null);
    setTimeout(() => {
      document.getElementById("result")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleCanvasReady = useCallback((canvas: HTMLCanvasElement) => {
    setCanvasEl(canvas);
  }, []);

  const handleReset = () => {
    setCardData(null);
    setCanvasEl(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#07001a] text-white">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-purple-900/40">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-violet-900/20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-2xl mx-auto px-5 py-12 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            AI Memory Card Generator
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            <span className="text-white">Your </span>
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              BTS Arirang
            </span>
            <br />
            <span className="text-white">Concert Memory</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-md mx-auto leading-relaxed">
            Turn your concert moment into a personalized memory card — crafted by AI, made for{" "}
            <span className="text-purple-400 font-semibold">ARMY</span>.
          </p>

          <div className="flex items-center justify-center gap-8 mt-8 text-sm">
            <div className="text-center">
              <div className="font-bold text-white text-xl">7</div>
              <div className="text-gray-500">Members</div>
            </div>
            <div className="w-px h-8 bg-purple-900" />
            <div className="text-center">
              <div className="font-bold text-white text-xl">3</div>
              <div className="text-gray-500">Languages</div>
            </div>
            <div className="w-px h-8 bg-purple-900" />
            <div className="text-center">
              <div className="font-bold text-white text-xl">∞</div>
              <div className="text-gray-500">Memories</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-2xl mx-auto px-5 py-12 space-y-12">
        {/* Generator Form */}
        {!cardData && (
          <section>
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
              <GeneratorForm
                onGenerate={handleGenerate}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            </div>
          </section>
        )}

        {/* Result */}
        {cardData && (
          <section id="result" className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 mb-3 px-4 py-2 rounded-full bg-green-900/30 border border-green-500/30 text-green-300 text-sm">
                ✨ Your memory card is ready
              </div>
              <h2 className="text-2xl font-bold text-white">
                Here&apos;s your personalized card
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Generated for{" "}
                <span style={{ color: cardData.member.color }}>
                  {cardData.member.emoji} {cardData.member.name}
                </span>{" "}
                · Seat: {cardData.seat}
              </p>
            </div>

            <div className="flex justify-center">
              <MemoryCard
                title={cardData.title}
                message={cardData.message}
                quote={cardData.quote}
                member={cardData.member}
                mood={cardData.mood}
                seat={cardData.seat}
                onCanvasReady={handleCanvasReady}
              />
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
              <h3 className="text-center text-sm font-semibold text-purple-300 uppercase tracking-widest mb-4">
                Share Your Memory
              </h3>
              <ShareButtons
                canvas={canvasEl}
                title={cardData.title}
                quote={cardData.quote}
                memberName={cardData.member.name}
              />
            </div>

            <button
              onClick={handleReset}
              className="w-full py-4 rounded-2xl border-2 border-purple-500/30 text-purple-400 font-semibold hover:border-purple-400 hover:text-purple-300 transition-all"
            >
              ↩ Create Another Memory Card
            </button>
          </section>
        )}

        {/* How it works */}
        {!cardData && (
          <section className="space-y-4">
            <h2 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest">
              How It Works
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {[
                { emoji: "💜", title: "Pick your bias", desc: "Choose your favorite BTS member" },
                { emoji: "✨", title: "Describe your vibe", desc: "Select your mood & seat" },
                { emoji: "🎴", title: "Get your card", desc: "AI crafts your personalized memory" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="text-center p-4 rounded-2xl bg-white/[0.03] border border-white/10"
                >
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
                  <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-gray-600 text-sm">
        <p>
          Made with <span className="text-purple-500">💜</span> for the global ARMY community
        </p>
        <p className="mt-1 text-xs text-gray-700">
          Not affiliated with HYBE, BTS, or Big Hit Music. Fan-made project.
        </p>
      </footer>
    </main>
  );
}
