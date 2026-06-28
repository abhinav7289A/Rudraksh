"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";

type Message = { role: "bot" | "user"; text: string };

const WELCOME: Message = {
  role: "bot",
  text: "Hi! I'm the Apex Assistant 🎓 Ask me about courses, fees, faculty or locations.",
};

const QUICK_REPLIES = ["IELTS fees", "Book a demo", "Locations"];

export default function Chatbot({ logoLetter = "A" }: { logoLetter?: string }) {
  const [open, setOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Clear the unread badge when window is opened for the first time
  useEffect(() => {
    if (open) setHasUnread(false);
  }, [open]);

  // Auto-scroll to newest message / typing indicator
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "bot", text: data.reply ?? "..." }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: "Something went wrong. Try again?" }]);
    } finally {
      setTyping(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <>
      {/* Launcher (boxed, rounded-2xl per spec §8) */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 grid place-items-center w-14 h-14 rounded-2xl text-white transition hover:-translate-y-1"
        style={{ background: "var(--accent)", boxShadow: "0 10px 30px -10px var(--accent-30)" }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
        {!open && hasUnread && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold grid place-items-center ring-2 ring-white">
            1
          </span>
        )}
      </button>

      {/* Window */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-40 w-[360px] max-w-[calc(100vw-24px)] h-[440px] max-h-[calc(100vh-120px)] rounded-xl bg-white ring-1 ring-slate-200 shadow-2xl flex flex-col overflow-hidden"
          style={{ animation: "chatbot-in 200ms cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          {/* Header */}
          <div className="bg-slate-900 text-white px-4 py-3 flex items-center gap-3">
            <div className="relative">
              <div className="grid place-items-center w-9 h-9 rounded-lg font-bold" style={{ background: "var(--accent)" }}>A</div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-heading text-sm font-bold">Institute Assistant</div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Online · replies instantly
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1 rounded hover:bg-white/10 transition" aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto bg-slate-50 px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-lg text-sm leading-snug ${m.role === "user" ? "text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}
                  style={m.role === "user" ? { background: "var(--accent)" } : undefined}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick replies — only after the welcome message, before any conversation */}
            {messages.length === 1 && !typing && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_REPLIES.map((q) => (
                  <button key={q} onClick={() => send(q)} className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300 transition">
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Typing indicator */}
            {typing && (
              <div className="flex justify-start">
                <div className="px-3 py-2.5 rounded-lg bg-white ring-1 ring-slate-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" style={{ animation: "typing-dot 1.4s infinite", animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" style={{ animation: "typing-dot 1.4s infinite", animationDelay: "200ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" style={{ animation: "typing-dot 1.4s infinite", animationDelay: "400ms" }} />
                </div>
              </div>
            )}
          </div>

          {/* Input bar */}
          <form onSubmit={onSubmit} className="border-t border-slate-200 bg-white p-3 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="grid place-items-center w-9 h-9 rounded-lg text-white transition hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "var(--accent)" }}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}