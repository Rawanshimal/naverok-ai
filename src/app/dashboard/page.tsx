"use client";
import React, { useState } from "react";

export default function DashboardPage() {
  const [topic, setTopic] = useState("");
  const [lang, setLang] = useState("ar");
  const [tone, setTone] = useState("friendly");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true); setError(null); setResult(null);
    try {
      const r = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, lang, tone })
      });
      const data = await r.json();
      if (!data.ok) throw new Error(data.error || "Unknown error");
      setResult(data.text);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  function copyText() {
    if (!result) return;
    navigator.clipboard.writeText(result);
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">Naverok AI — Caption Generator</h1>
      <p className="text-gray-600 mt-2">Generate captions in Arabic, Kurdish, or English for your business or content.</p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium">Topic / Brief</label>
          <textarea
            className="mt-1 w-full rounded border p-3"
            rows={3}
            placeholder="مثال: افتتاح مطعم جديد في دهوك"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium">Language</label>
            <select className="mt-1 w-full rounded border p-2" value={lang} onChange={e=>setLang(e.target.value)}>
              <option value="ar">Arabic</option>
              <option value="ku">Kurdish</option>
              <option value="en">English</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Tone</label>
            <select className="mt-1 w-full rounded border p-2" value={tone} onChange={e=>setTone(e.target.value)}>
              <option value="friendly">Friendly</option>
              <option value="energetic">Energetic</option>
              <option value="luxury">Luxury</option>
              <option value="casual">Casual</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={generate} disabled={loading || !topic.trim()} className="w-full rounded bg-indigo-600 text-white py-2 disabled:opacity-50">
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>
        </div>

        {error && <div className="p-3 bg-red-50 text-red-700 rounded">{error}</div>}

        {result && (
          <div className="mt-4 p-4 border rounded bg-white">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Result</h2>
              <button onClick={copyText} className="text-sm underline">Copy</button>
            </div>
            <pre className="whitespace-pre-wrap text-sm mt-2">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
