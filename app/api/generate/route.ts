import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { member, mood, seat, language } = await req.json();

    if (!member || !mood || !seat) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const langInstruction =
      language === "fr"
        ? "Write entirely in French."
        : language === "ko"
        ? "Write entirely in Korean."
        : "Write in English.";

    const prompt = `You are a heartfelt BTS concert memory card creator. An ARMY fan just experienced a magical BTS Arirang concert moment.

Fan details:
- Favorite BTS member: ${member}
- Their mood/feeling: ${mood}
- Their seat/section: ${seat}

Create a personalized concert memory card with:
1. A short, poetic TITLE (max 8 words) — make it feel like a chapter name from their personal story
2. A heartfelt MESSAGE (3-5 sentences) — personal, emotional, specific to their member and mood. Reference the concert energy, the lights, the crowd, the stage. Use "you" to speak directly to the fan.
3. A QUOTE — one powerful line that captures the essence of this memory (can be inspired by BTS lyrics but don't directly quote copyrighted lyrics — make it original)

${langInstruction}

Respond ONLY with valid JSON in this exact format:
{
  "title": "...",
  "message": "...",
  "quote": "..."
}`;

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 500,
      messages: [{ role: "user", content: prompt }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Invalid response format from AI");
    }

    const data = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      title: data.title || "A Night to Remember",
      message: data.message || "This moment is yours forever.",
      quote: data.quote || "In every heartbeat, we are one.",
    });
  } catch (error) {
    console.error("Generate API error:", error);

    if (error instanceof Anthropic.APIError) {
      if (error.status === 401) {
        return NextResponse.json(
          { error: "Invalid API key. Please check your ANTHROPIC_API_KEY." },
          { status: 401 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to generate memory card. Please try again." },
      { status: 500 }
    );
  }
}
