"use client";

import { useEffect, useState } from "react";
import { Claim } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { eventLabel, t, type Lang } from "@/lib/i18n";
import { pseudoTxHash, shortenHash } from "@/lib/utils";

export function EvidenceDrawer({
  claim,
  lang,
  autoOpen
}: {
  claim: Claim;
  lang: Lang;
  autoOpen?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const mismatch = claim.docs.some((doc) => doc.integrity === "MISMATCHED" || (doc.required && !doc.hash));
  const locale = lang === "ko" ? "ko-KR" : "en-US";

  useEffect(() => {
    if (autoOpen) setOpen(true);
  }, [autoOpen]);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // no-op
    }
  };

  return (
    <div>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        {t(lang, "evidence_button")}
      </Button>
      {open ? (
        <div className="fixed inset-0 z-40 flex items-center justify-end bg-black/20 p-4">
          <div className="h-full w-full max-w-lg animate-rise rounded-2xl bg-white p-6 shadow-lift">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slateink-900">{t(lang, "evidence_drawer_title")}</h3>
              <button
                className="text-sm font-semibold text-slateink-500 transition hover:text-slateink-900"
                onClick={() => setOpen(false)}
                type="button"
              >
                {t(lang, "evidence_close")}
              </button>
            </div>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <Badge tone={mismatch ? "danger" : "success"} className="text-sm">
                  {mismatch ? t(lang, "evidence_mismatch") : t(lang, "evidence_hash_matched")}
                </Badge>
                <p className="text-xs text-slateink-500">{t(lang, "evidence_offchain")}</p>
              </div>
              <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slateink-500">
                  {t(lang, "evidence_event_log")}
                </p>
                {claim.events.map((event, index) => (
                  <div key={`${event.type}-${index}`} className="text-sm text-slateink-700">
                    <p className="font-semibold text-slateink-900">{eventLabel(lang, event.type)}</p>
                    <p className="text-xs text-slateink-500">
                      {new Date(event.timestamp).toLocaleString(locale)} · {event.actor}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slateink-500">
                      <span>Block #{1200 + index}</span>
                      <span>Tx {shortenHash(pseudoTxHash(`${event.type}-${event.timestamp}`))}</span>
                    </div>
                  </div>
                ))}
                <p className="text-[11px] text-slateink-500">{t(lang, "evidence_ledger_note")}</p>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slateink-500">
                  {t(lang, "evidence_hashes")}
                </p>
                {claim.docs.map((doc) => (
                  <div key={doc.docId} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                    <div>
                      <p className="text-xs font-semibold text-slateink-700">{doc.filename}</p>
                      <p className="text-xs text-slateink-500">{shortenHash(doc.hash || "pending")}</p>
                    </div>
                    <button
                      className="text-xs font-semibold text-slateink-600 hover:text-slateink-900"
                      onClick={() => copyText(doc.hash || "pending")}
                      type="button"
                    >
                      {t(lang, "evidence_copy")}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
