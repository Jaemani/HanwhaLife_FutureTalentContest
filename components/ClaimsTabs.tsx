"use client";

import { useMemo, useState } from "react";
import { Claim } from "@/lib/store";
import { Tabs } from "@/components/ui/tabs";
import { ClaimTable } from "@/components/ClaimTable";
import { t, type Lang } from "@/lib/i18n";

export function ClaimsTabs({ claims, lang }: { claims: Claim[]; lang: Lang }) {
  const [tab, setTab] = useState("auto");
  const tabOptions = [
    { label: t(lang, "tab_auto"), value: "auto" },
    { label: t(lang, "tab_need"), value: "need" },
    { label: t(lang, "tab_flagged"), value: "flagged" }
  ];

  const filtered = useMemo(() => {
    if (tab === "need") return claims.filter((claim) => claim.status === "NEED_INFO");
    if (tab === "flagged") return claims.filter((claim) => claim.status === "FLAGGED");
    return claims.filter((claim) => ["FAST_TRACK", "PAID", "SUBMITTED", "RESUBMITTED"].includes(claim.status));
  }, [claims, tab]);

  return (
    <div className="space-y-6">
      <Tabs tabs={tabOptions} value={tab} onChange={setTab} />
      <ClaimTable claims={filtered} lang={lang} />
    </div>
  );
}
