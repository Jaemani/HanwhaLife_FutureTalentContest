"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Claim } from "@/lib/store";
import { actionLabel, t, type Lang } from "@/lib/i18n";

export function DecisionPanel({ claim, lang }: { claim: Claim; lang: Lang }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const label = actionLabel(lang, claim.status);
  const disabled = claim.status === "PAID" || claim.status === "APPROVED";

  const handleAction = async () => {
    if (disabled) return;
    setLoading(true);
    await fetch(`/api/claims/${claim.claimId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "NEXT" })
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/70 bg-white/80 p-6 shadow-soft">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "decision_panel_title")}</p>
        <h3 className="mt-2 text-lg font-semibold text-slateink-900">{t(lang, "decision_panel_next")}</h3>
      </div>
      <p className="text-sm text-slateink-500">{t(lang, "decision_panel_subtitle")}</p>
      <Button
        variant="primary"
        size="lg"
        disabled={disabled || loading}
        onClick={handleAction}
        className="w-full"
      >
        {loading ? "Processing..." : label}
      </Button>
      <Button variant="secondary" size="sm" className="w-full">
        {t(lang, "decision_secondary")}
      </Button>
      <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slateink-500">
        {t(lang, "decision_hint")}
      </div>
    </div>
  );
}
