"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

export function LanguageToggle({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const setLang = async (next: Lang) => {
    if (next === lang) return;
    setLoading(true);
    await fetch("/api/lang", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: next })
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white/80 p-1 text-xs font-semibold text-slateink-600">
      <button
        type="button"
        onClick={() => setLang("en")}
        disabled={loading}
        className={cn(
          "rounded-full px-3 py-1 transition",
          lang === "en" ? "bg-slate-900 text-white" : "hover:text-slateink-900"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ko")}
        disabled={loading}
        className={cn(
          "rounded-full px-3 py-1 transition",
          lang === "ko" ? "bg-slate-900 text-white" : "hover:text-slateink-900"
        )}
      >
        KOR
      </button>
    </div>
  );
}
