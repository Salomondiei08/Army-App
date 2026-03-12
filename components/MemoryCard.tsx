"use client";

import { useRef, useEffect, useCallback } from "react";
import { Member, Mood } from "@/lib/constants";

type MemoryCardProps = {
  title: string;
  message: string;
  quote: string;
  member: Member;
  mood: Mood;
  seat: string;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
};

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

export default function MemoryCard({
  title,
  message,
  quote,
  member,
  mood,
  seat,
  onCanvasReady,
}: MemoryCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawCard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = 1080;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // --- Background: deep space gradient ---
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#0a0015");
    bgGrad.addColorStop(0.5, "#12002e");
    bgGrad.addColorStop(1, "#0d0025");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // --- Subtle radial glow (member color) ---
    const glowGrad = ctx.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, 520);
    glowGrad.addColorStop(0, member.color + "30");
    glowGrad.addColorStop(0.5, member.color + "12");
    glowGrad.addColorStop(1, "transparent");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, W, H);

    // --- Corner decorations ---
    const cornerSize = 80;
    ctx.strokeStyle = member.color + "60";
    ctx.lineWidth = 2;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(40, 40 + cornerSize);
    ctx.lineTo(40, 40);
    ctx.lineTo(40 + cornerSize, 40);
    ctx.stroke();
    // Top-right
    ctx.beginPath();
    ctx.moveTo(W - 40 - cornerSize, 40);
    ctx.lineTo(W - 40, 40);
    ctx.lineTo(W - 40, 40 + cornerSize);
    ctx.stroke();
    // Bottom-left
    ctx.beginPath();
    ctx.moveTo(40, H - 40 - cornerSize);
    ctx.lineTo(40, H - 40);
    ctx.lineTo(40 + cornerSize, H - 40);
    ctx.stroke();
    // Bottom-right
    ctx.beginPath();
    ctx.moveTo(W - 40 - cornerSize, H - 40);
    ctx.lineTo(W - 40, H - 40);
    ctx.lineTo(W - 40, H - 40 - cornerSize);
    ctx.stroke();

    // --- Floating stars ---
    const stars = [
      [120, 180], [980, 220], [200, 820], [900, 750],
      [500, 120], [340, 960], [750, 950], [60, 500],
      [1020, 490], [660, 80],
    ];
    stars.forEach(([sx, sy], i) => {
      ctx.fillStyle = i % 2 === 0 ? member.color + "90" : "#ffffff50";
      ctx.font = `${12 + (i % 3) * 8}px Arial`;
      ctx.textAlign = "center";
      ctx.fillText("✦", sx, sy);
    });

    // --- Member emoji + name header ---
    ctx.font = "bold 52px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = member.color;
    ctx.fillText(`${member.emoji}  ${member.name}`, W / 2, 130);

    // --- Decorative divider line ---
    const divGrad = ctx.createLinearGradient(W * 0.2, 0, W * 0.8, 0);
    divGrad.addColorStop(0, "transparent");
    divGrad.addColorStop(0.5, member.color + "80");
    divGrad.addColorStop(1, "transparent");
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(W * 0.2, 155);
    ctx.lineTo(W * 0.8, 155);
    ctx.stroke();

    // --- ARMY badge ---
    ctx.font = "bold 20px Arial";
    ctx.fillStyle = "#9d4edd";
    ctx.textAlign = "center";
    ctx.fillText("💜 BTS ARIRANG CONCERT  •  ARMY MEMORY CARD", W / 2, 192);

    // --- Main title ---
    ctx.font = "bold 58px Georgia, serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.shadowColor = member.color;
    ctx.shadowBlur = 20;
    wrapText(ctx, `"${title}"`, W / 2, 265, W - 160, 68);
    ctx.shadowBlur = 0;

    // --- Separator dots ---
    ctx.font = "18px Arial";
    ctx.fillStyle = member.color + "80";
    ctx.fillText("· · · · ·", W / 2, 360);

    // --- Message ---
    ctx.font = "26px Georgia, serif";
    ctx.fillStyle = "#e2d9f3";
    ctx.textAlign = "center";
    const afterMessage = wrapText(ctx, message, W / 2, 400, W - 200, 40);

    // --- Quote block ---
    const quoteY = Math.max(afterMessage + 40, 620);
    const quoteBoxH = 130;
    const quoteBoxX = 80;
    const quoteBoxW = W - 160;

    // Quote box background
    const quoteBoxGrad = ctx.createLinearGradient(quoteBoxX, quoteY, quoteBoxX + quoteBoxW, quoteY + quoteBoxH);
    quoteBoxGrad.addColorStop(0, member.color + "18");
    quoteBoxGrad.addColorStop(1, "#7c3aed18");
    ctx.fillStyle = quoteBoxGrad;
    ctx.beginPath();
    ctx.roundRect(quoteBoxX, quoteY, quoteBoxW, quoteBoxH, 16);
    ctx.fill();
    ctx.strokeStyle = member.color + "40";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Quote marks
    ctx.font = "bold 80px Georgia, serif";
    ctx.fillStyle = member.color + "40";
    ctx.textAlign = "left";
    ctx.fillText('"', quoteBoxX + 20, quoteY + 70);

    ctx.font = "italic 28px Georgia, serif";
    ctx.fillStyle = member.color;
    ctx.textAlign = "center";
    ctx.shadowColor = member.color;
    ctx.shadowBlur = 8;
    wrapText(ctx, quote, W / 2, quoteY + 48, quoteBoxW - 80, 38);
    ctx.shadowBlur = 0;

    // --- Seat & mood info ---
    const infoY = quoteY + quoteBoxH + 50;
    ctx.font = "22px Arial";
    ctx.fillStyle = "#8b7fb0";
    ctx.textAlign = "center";
    ctx.fillText(`${mood.emoji}  ${mood.label.toUpperCase()}  ·  SEAT: ${seat.toUpperCase()}`, W / 2, infoY);

    // --- Bottom divider ---
    const divGrad2 = ctx.createLinearGradient(W * 0.25, 0, W * 0.75, 0);
    divGrad2.addColorStop(0, "transparent");
    divGrad2.addColorStop(0.5, "#7c3aed60");
    divGrad2.addColorStop(1, "transparent");
    ctx.strokeStyle = divGrad2;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(W * 0.25, H - 80);
    ctx.lineTo(W * 0.75, H - 80);
    ctx.stroke();

    // --- Watermark footer ---
    ctx.font = "18px Arial";
    ctx.fillStyle = "#4a3a6a";
    ctx.textAlign = "center";
    ctx.fillText("army-memories.vercel.app  •  Made with 💜 for ARMY", W / 2, H - 45);

    // Notify parent
    onCanvasReady?.(canvas);
  }, [title, message, quote, member, mood, seat, onCanvasReady]);

  useEffect(() => {
    drawCard();
  }, [drawCard]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl shadow-purple-500/20"
      style={{ aspectRatio: "1/1" }}
    />
  );
}
