"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Claim } from "@/lib/store";
import { Tabs } from "@/components/ui/tabs";
import { ClaimTable } from "@/components/ClaimTable";
import { t, type Lang } from "@/lib/i18n";

export function ClaimsTabs({
  claims,
  lang,
  queueMix
}: {
  claims: Claim[];
  lang: Lang;
  queueMix?: { auto: number; need: number; flagged: number };
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [tab, setTab] = useState("auto");
  const highlightId = searchParams.get("highlight") ?? "";
  const autoOpen = searchParams.get("autoOpen") === "1";
  const tabOptions = [
    { label: `${t(lang, "tab_auto")}${queueMix ? ` (${queueMix.auto})` : ""}`, value: "auto" },
    { label: `${t(lang, "tab_need")}${queueMix ? ` (${queueMix.need})` : ""}`, value: "need" },
    { label: `${t(lang, "tab_flagged")}${queueMix ? ` (${queueMix.flagged})` : ""}`, value: "flagged" }
  ];

  useEffect(() => {
    const requestedTab = searchParams.get("tab");
    if (requestedTab === "flagged" || requestedTab === "need" || requestedTab === "auto") {
      setTab(requestedTab);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (tab === "need") return claims.filter((claim) => claim.status === "NEED_INFO");
    if (tab === "flagged") return claims.filter((claim) => claim.status === "FLAGGED");
    return claims.filter((claim) => ["FAST_TRACK", "PAID", "SUBMITTED", "RESUBMITTED"].includes(claim.status));
  }, [claims, tab]);

  useEffect(() => {
    if (!highlightId) return;
    const row = document.getElementById(`claim-${highlightId}`);
    if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [highlightId, tab]);

  useEffect(() => {
    if (!highlightId || !autoOpen) return;
    const timer = window.setTimeout(() => {
      router.push(`/payer/claims/${highlightId}?open=1`);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [autoOpen, highlightId, router]);

  return (
    <div className="space-y-6">
      <Tabs tabs={tabOptions} value={tab} onChange={setTab} />
      <ClaimTable claims={filtered} lang={lang} highlightId={highlightId} />
    </div>
  );
}
