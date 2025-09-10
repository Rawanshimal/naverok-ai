// src/app/api/generate/route.ts

import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
    console.log("🔑 Loaded OpenRouter Key:", process.env.OPENROUTER_API_KEY);

  try {
    const { topic, lang = "ar", tone = "friendly" } = await req.json();

    const system = `You are an assistant that writes short, clear social media captions for small businesses and creators in Iraq and Kurdistan.
Use this language: ${lang}.
Use this tone: ${tone}.
Audience: local people on Instagram or TikTok.
Include a call to action.
Length: max 80 words.
At the end, return 5–10 hashtags in the same language.`;

    const user = `Write a caption about: ${topic}`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
  "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
  "Content-Type": "application/json",
  "HTTP-Referer": "http://localhost:3000",
  "X-Title": "naverok-ai",
},
  body: JSON.stringify({
    max_tokens: 1000,
    model: "openai/gpt-4o",
    messages: [
      { role: "system", content: system },
      { role: "user", content: user }
    ],
    temperature: 0.7,
  }),
});




    const data = await response.json();
    console.log("🔍 OpenRouter Response:", data);
    const text = data.choices?.[0]?.message?.content ?? "No response";

    return Response.json({ ok: true, text });

  } catch (e) {
    if (e instanceof Error) {
      return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ ok: false, error: "Unknown error" }), { status: 500 });
  }
  
}
