"use client";

import { useState } from "react";
import { Sparkles, X, Send } from "lucide-react";
import { api } from "@/lib/api";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

/**
 * The Rufus-style AI shopping assistant. A floating widget that answers
 * questions about products, craft heritage, and orders by calling
 * POST /api/ai/chat on the backend (see app/services/ai_service.py).
 */
export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Namaste! I'm the Viraasat assistant — ask me about a craft, a region, or help finding a gift." },
  ]);
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg: Msg = { role: "user", content: input };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const { data } = await api.post("/api/ai/chat", {
        message: userMsg.content,
        history: next.slice(0, -1),
      });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Sorry, I couldn't reach the assistant just now." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div
          className="mb-3 w-80 rounded-xl border shadow-lg flex flex-col overflow-hidden"
          style={{ borderColor: "var(--line)", background: "var(--paper)", height: 420 }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "var(--line)", background: "var(--indigo)", color: "var(--paper)" }}>
            <span className="text-sm font-medium flex items-center gap-2"><Sparkles size={14} /> Viraasat Assistant</span>
            <button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={16} /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg max-w-[85%] ${m.role === "user" ? "ml-auto" : ""}`}
                style={{
                  background: m.role === "user" ? "var(--brass)" : "var(--paper-dim)",
                  color: m.role === "user" ? "var(--paper)" : "var(--ink)",
                }}
              >
                {m.content}
              </div>
            ))}
            {loading && <div className="text-xs opacity-60">thinking…</div>}
          </div>
          <div className="flex items-center gap-2 p-2 border-t" style={{ borderColor: "var(--line)" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about a craft or product…"
              className="flex-1 bg-transparent outline-none text-sm px-2"
            />
            <button onClick={send} aria-label="Send message" style={{ color: "var(--madder)" }}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="rounded-full p-4 shadow-lg"
        style={{ background: "var(--madder)", color: "var(--paper)" }}
        aria-label="Open AI assistant"
      >
        <Sparkles size={20} />
      </button>
    </div>
  );
}
