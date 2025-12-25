"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { interpolate, t, type Lang } from "@/lib/i18n";

export function AttackControls({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);

  const runAttack = async (type: "duplicate" | "tamper") => {
    setStatus(t(lang, "attack_running"));
    const response = await fetch(`/api/attacks/${type}`, { method: "POST" });
    const data = await response.json();
    const typeLabel = type === "duplicate" ? t(lang, "attack_type_duplicate") : t(lang, "attack_type_tamper");
    setStatus(
      data?.claimId
        ? interpolate(t(lang, "attack_applied"), { type: typeLabel, claimId: data.claimId })
        : t(lang, "attack_none")
    );
    if (data?.claimId) {
      window.setTimeout(() => {
        router.push(`/payer?tab=flagged&highlight=${data.claimId}&kpi=attack&autoOpen=1`);
      }, 700);
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/70 bg-white/80 p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-slateink-900">{t(lang, "attack_title")}</h3>
      <p className="text-sm text-slateink-500">{t(lang, "attack_desc")}</p>
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => runAttack("duplicate")}>
          {t(lang, "attack_duplicate")}
        </Button>
        <Button variant="primary" onClick={() => runAttack("tamper")}>
          {t(lang, "attack_tamper")}
        </Button>
      </div>
      {status ? <p className="text-sm text-slateink-600">{status}</p> : null}
    </div>
  );
}
