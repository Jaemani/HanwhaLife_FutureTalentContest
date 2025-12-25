"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { shortenHash } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

type UploadedDoc = { filename: string; hash: string };

async function hashFile(file: File) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(digest));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function ProviderForm({ lang }: { lang: Lang }) {
  const [providerId, setProviderId] = useState("SeoulMed-01");
  const [amount, setAmount] = useState(520000);
  const [docs, setDocs] = useState<UploadedDoc[]>([]);
  const [claimId, setClaimId] = useState<string | null>(null);
  const [fingerprint, setFingerprint] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    const list: UploadedDoc[] = [];
    for (const file of Array.from(files)) {
      const hash = await hashFile(file);
      list.push({ filename: file.name, hash });
    }
    setDocs(list);
  };

  const combinedFingerprint = useMemo(() => {
    if (docs.length === 0) return "";
    return docs.map((doc) => doc.hash).join("");
  }, [docs]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const response = await fetch("/api/claims", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ providerId, amount, docs })
    });
    const data = await response.json();
    setClaimId(data.claimId);
    setFingerprint(combinedFingerprint || data.docs?.[0]?.hash);
    setLoading(false);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slateink-700">
          {t(lang, "provider_label_id")}
          <input
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateink-900 focus:border-slate-400 focus:outline-none"
            value={providerId}
            onChange={(event) => setProviderId(event.target.value)}
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slateink-700">
          {t(lang, "provider_label_amount")}
          <input
            type="number"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateink-900 focus:border-slate-400 focus:outline-none"
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
          />
        </label>
      </div>

      <div
        className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center transition hover:border-slate-300"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          handleFiles(event.dataTransfer.files);
        }}
      >
        <p className="text-sm font-semibold text-slateink-700">{t(lang, "provider_drop_title")}</p>
        <p className="mt-2 text-xs text-slateink-500">{t(lang, "provider_drop_desc")}</p>
        <input
          className="mt-4 w-full text-sm text-slateink-500"
          type="file"
          multiple
          onChange={(event) => handleFiles(event.target.files)}
        />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slateink-500">
          {t(lang, "provider_evidence_preview")}
        </p>
        {docs.length === 0 ? (
          <p className="mt-3 text-sm text-slateink-500">{t(lang, "provider_no_files")}</p>
        ) : (
          <div className="mt-3 space-y-2">
            {docs.map((doc) => (
              <div key={doc.filename} className="flex items-center justify-between text-sm text-slateink-700">
                <span>{doc.filename}</span>
                <span className="text-xs text-slateink-500">{shortenHash(doc.hash)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <Button variant="primary" size="lg" type="submit" disabled={loading || docs.length === 0}>
        {loading ? t(lang, "provider_submitting") : t(lang, "provider_submit")}
      </Button>

      {claimId ? (
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">
          <p className="font-semibold">{t(lang, "provider_success")}</p>
          <p className="mt-1">
            {t(lang, "provider_claim_id")} {claimId}
          </p>
          <p className="mt-1">
            {t(lang, "provider_fingerprint")} {shortenHash(fingerprint || "")}
          </p>
        </div>
      ) : null}
    </form>
  );
}
