"use client";

import { useState } from "react";

const DEFAULT_QUESTIONS = [
  "Next.js SaaS starter template",
  "Fintech UI kit in Figma",
  "MERN e-commerce source code",
  "Assets under ৳1,500",
];

export default function FloatingAiAssistant({ onAskAi }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([
    {
      role: "assistant",
      text: "Tap a quick question or type your project idea — I’ll pick the best assets fast.",
    },
  ]);

  async function sendQuestion(text) {
    const q = (text ?? input).trim();
    if (!q || loading) return;

    setInput("");
    setLoading(true);
    setItems((prev) => [...prev, { role: "user", text: q }]);

    try {
      const data = await onAskAi(q);
      const reply =
        data?.summary ||
        "Best matches are ready based on your project requirements.";
      setItems((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setItems((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Quick matches are ready below — try another prompt anytime.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-violet-400/35 bg-[#0c0a1d]/95 p-4 text-white shadow-2xl backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold">PixelMart AI</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded px-2 py-0.5 text-xs text-white/70 hover:bg-white/10"
            >
              ✕
            </button>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {DEFAULT_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => sendQuestion(q)}
                className="rounded-full border border-violet-300/30 bg-violet-500/15 px-2.5 py-1 text-[11px] text-violet-100 transition hover:bg-violet-500/30 disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="mb-3 max-h-52 space-y-2 overflow-y-auto pr-1 text-xs">
            {items.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-xl px-3 py-2 leading-relaxed ${
                  m.role === "user"
                    ? "ml-6 bg-violet-600 text-white"
                    : "mr-4 border border-white/10 bg-white/5 text-white/90"
                }`}
              >
                {m.text}
              </div>
            ))}

            {loading && (
              <div className="mr-4 space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="skeleton h-3 w-4/5 rounded" />
                <div className="skeleton h-3 w-3/5 rounded" />
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write your question..."
              className="flex-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white outline-none focus:border-violet-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-400 disabled:opacity-50"
            >
              Ask
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative flex items-center gap-2 rounded-full border border-violet-300/50 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(139,92,246,0.7)] transition hover:scale-105 active:scale-95"
      >
        <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-violet-500/30" />
        <span>✨</span>
        <span>AI Assistant</span>
      </button>
    </div>
  );
}
