"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { t, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type ChatMessage = { role: "user" | "agent"; text: string };

const cannedReplies = [
  {
    match: ["delay", "지연", "늦", "언제"],
    en: "Your claim is in review. The average turnaround is 1.8 days.",
    ko: "현재 심사 중이며 평균 처리 시간은 1.8일입니다."
  },
  {
    match: ["missing", "서류", "추가", "자료"],
    en: "We requested additional documents. Upload the visit note to proceed.",
    ko: "추가 서류가 필요합니다. 진료기록을 업로드해 주세요."
  },
  {
    match: ["approve", "승인", "지급"],
    en: "AI predicts 82% approval. Final decision follows policy checks.",
    ko: "AI 승인 확률은 82%이며 최종 결정은 정책 검증 후 확정됩니다."
  }
];

export function ChatbotWidget({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "agent", text: t(lang, "chatbot_cta") }
  ]);
  const [input, setInput] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState("");

  const placeholder = t(lang, "chatbot_input_placeholder");

  const sendMessage = () => {
    if (!input.trim()) return;
    if (!consent) {
      setError(t(lang, "chatbot_opt_in_required"));
      return;
    }
    setError("");
    const userMessage: ChatMessage = { role: "user", text: input.trim() };
    const response = cannedReplies.find((reply) =>
      reply.match.some((keyword) => input.toLowerCase().includes(keyword))
    );
    const agentMessage: ChatMessage = {
      role: "agent",
      text: response ? (lang === "ko" ? response.ko : response.en) : t(lang, "chatbot_cta")
    };
    setMessages((prev) => [...prev, userMessage, agentMessage]);
    setInput("");
  };

  const transcript = useMemo(() => messages.slice(-6), [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open ? (
        <div className="w-80 rounded-2xl border border-slate-200 bg-white shadow-lift">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "chatbot_label")}</p>
              <p className="text-xs text-slateink-500">{t(lang, "chatbot_disclaimer")}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-slateink-500 hover:text-slateink-900"
            >
              {t(lang, "chatbot_close")}
            </button>
          </div>
          <div className="max-h-72 space-y-3 overflow-y-auto px-4 py-3 text-sm">
            {transcript.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "rounded-xl px-3 py-2",
                  message.role === "agent"
                    ? "bg-slate-100 text-slateink-700"
                    : "bg-hanwha-orange/10 text-slateink-900"
                )}
              >
                {message.text}
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 px-4 py-3">
            <label className="flex items-center gap-2 text-xs text-slateink-500">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              {t(lang, "chatbot_consent")}
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slateink-700 focus:outline-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={placeholder}
              />
              <Button variant="primary" size="sm" type="button" onClick={sendMessage}>
                {t(lang, "chatbot_send")}
              </Button>
            </div>
            {error ? <p className="mt-2 text-xs text-rose-600">{error}</p> : null}
          </div>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-hanwha-orange text-white shadow-lift transition hover:opacity-90"
      >
        AI
      </button>
    </div>
  );
}
