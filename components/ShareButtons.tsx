"use client";

import { useRef, useState } from "react";

type ShareButtonsProps = {
  canvas: HTMLCanvasElement | null;
  title: string;
  quote: string;
  memberName: string;
};

export default function ShareButtons({ canvas, title, quote, memberName }: ShareButtonsProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [copying, setCopying] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);

  const getDataUrl = () => {
    if (!canvas) return null;
    return canvas.toDataURL("image/png");
  };

  const handleDownload = () => {
    const dataUrl = getDataUrl();
    if (!dataUrl) return;

    const link = document.createElement("a");
    link.download = `bts-army-memory-${memberName.toLowerCase().replace(" ", "-")}.png`;
    link.href = dataUrl;
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const shareText = `💜 "${title}"\n\n"${quote}"\n\n— My BTS Arirang Concert Memory Card\n#BTS #ARMY #ARMYMemoryCard`;

  const handleShareX = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const handleCopyCaption = async () => {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = shareText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setTimeout(() => setCopying(false), 2000);
  };

  const handleInstagram = () => {
    // Download first, then show instructions
    handleDownload();
  };

  return (
    <div className="space-y-4">
      {/* Primary download */}
      <button
        onClick={handleDownload}
        className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-600 text-white font-bold text-lg hover:from-purple-400 hover:to-violet-500 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/30"
      >
        {downloaded ? (
          <>
            <span>✅</span>
            <span>Saved to your device!</span>
          </>
        ) : (
          <>
            <span>⬇️</span>
            <span>Download Memory Card</span>
          </>
        )}
      </button>

      {/* Share row */}
      <div className="grid grid-cols-2 gap-3">
        {/* Share on X */}
        <button
          onClick={handleShareX}
          className="flex items-center justify-center gap-2 py-3 rounded-xl bg-black border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all hover:scale-[1.02]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Share on X
        </button>

        {/* Instagram: download + caption */}
        <button
          onClick={handleInstagram}
          className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white font-semibold text-sm hover:opacity-90 transition-all hover:scale-[1.02]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          Save for Instagram
        </button>
      </div>

      {/* Copy caption */}
      <button
        onClick={handleCopyCaption}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-white/10 bg-white/5 text-gray-300 font-medium text-sm hover:border-purple-400/50 hover:text-white transition-all"
      >
        {copying ? (
          <>✅ Caption copied!</>
        ) : (
          <>📋 Copy caption + hashtags</>
        )}
      </button>

      {/* Instagram tip */}
      <p className="text-xs text-gray-500 text-center">
        📸 For Instagram: download the card → open Instagram → create new post → paste caption
      </p>

      {/* Hidden anchor */}
      <a ref={linkRef} className="hidden" />
    </div>
  );
}
