"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { shortenHash } from "@/lib/utils";
import { interpolate, t, type Lang } from "@/lib/i18n";

type UploadedDoc = { filename: string; hash: string; status: "ATTACHED" | "MISSING"; required: boolean };

type PrecheckIssue = { type: "MISSING"; doc: string };

export function ProviderForm({ lang }: { lang: Lang }) {
  const [providerId, setProviderId] = useState("SeoulMed-01");
  const [amount, setAmount] = useState(520000);
  const [docs, setDocs] = useState<UploadedDoc[]>([
    { filename: lang === "ko" ? "영수증" : "Receipt", hash: "", status: "MISSING", required: true },
    { filename: lang === "ko" ? "진단확인서" : "Diagnosis confirmation", hash: "", status: "MISSING", required: true },
    { filename: lang === "ko" ? "기타 서류" : "Additional document", hash: "", status: "MISSING", required: false }
  ]);
  const [claimId, setClaimId] = useState<string | null>(null);
  const [fingerprint, setFingerprint] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [precheckLoading, setPrecheckLoading] = useState(false);
  const [precheck, setPrecheck] = useState<{ approve: number; needInfo: number; flag: number } | null>(null);
  const [precheckIssue, setPrecheckIssue] = useState<PrecheckIssue | null>(null);

  const combinedFingerprint = useMemo(() => {
    const attached = docs.filter((doc) => doc.status === "ATTACHED");
    if (attached.length === 0) return "";
    return attached.map((doc) => doc.hash).join("");
  }, [docs]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const payloadDocs = docs.map((doc) => ({
      filename: doc.filename,
      hash: doc.status === "MISSING" ? "" : doc.hash
    }));
    const response = await fetch("/api/claims", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ providerId, amount, docs: payloadDocs })
    });
    const data = await response.json();
    setClaimId(data.claimId);
    setFingerprint(combinedFingerprint || data.docs?.[0]?.hash);
    setLoading(false);
  };

  const setDocStatus = (filename: string, status: UploadedDoc["status"]) => {
    setDocs((prev) =>
      prev.map((doc) => {
        if (doc.filename !== filename) return doc;
        const hash = status === "MISSING" ? "" : "c2fc0a1988b42d39f2e8a4f5d2b1e1f9";
        return { ...doc, status, hash };
      })
    );
  };

  const simulateAllAttached = () => {
    setDocs((prev) => prev.map((doc) => ({ ...doc, status: "ATTACHED", hash: "d4fc0a1988b42d39f2e8a4f5d2b1e1f9" })));
  };

  const copyFingerprint = async () => {
    if (!combinedFingerprint) return;
    try {
      await navigator.clipboard.writeText(combinedFingerprint);
    } catch {
      // no-op
    }
  };

  const clamp = (value: number) => Math.max(0.05, Math.min(0.9, value));
  const statusLabel = (status: UploadedDoc["status"]) =>
    status === "ATTACHED" ? t(lang, "provider_doc_attached_label") : t(lang, "provider_doc_missing_label");

  const estimatePrediction = () => {
    const requiredDocs = docs.filter((doc) => doc.required);
    const attachedRequired = requiredDocs.filter((doc) => doc.status === "ATTACHED").length;
    let approve = attachedRequired >= requiredDocs.length ? 0.78 : attachedRequired === 1 ? 0.52 : 0.28;
    let needInfo = attachedRequired >= requiredDocs.length ? 0.14 : 0.32;
    let flag = 1 - approve - needInfo;
    if (amount > 1000000) {
      approve -= 0.1;
      needInfo += 0.05;
      flag += 0.05;
    }
    approve = clamp(approve);
    needInfo = clamp(needInfo);
    flag = clamp(1 - approve - needInfo);
    return { approve, needInfo, flag };
  };

  const runPrecheck = () => {
    setPrecheckLoading(true);
    window.setTimeout(() => {
      setPrecheck(estimatePrediction());
      const optionalMissing = docs.some((doc) => !doc.required && doc.status === "MISSING");
      if (optionalMissing) {
        const suggestions =
          lang === "ko"
            ? ["X-ray 사본", "진료 요약서", "진료비 세부내역", "입퇴원확인서"]
            : ["X-ray copy", "Visit summary", "Itemized bill", "Admission/discharge note"];
        const target = suggestions[Math.floor(Math.random() * suggestions.length)];
        setPrecheckIssue({ type: "MISSING", doc: target });
      } else {
        setPrecheckIssue(null);
      }
      setPrecheckLoading(false);
    }, 450);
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

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slateink-700">{t(lang, "provider_drop_title")}</p>
            <p className="text-xs text-slateink-500">{t(lang, "provider_drop_desc")}</p>
          </div>
          <Button variant="secondary" size="sm" type="button" onClick={simulateAllAttached}>
            {t(lang, "provider_simulate_attached")}
          </Button>
        </div>
        <div className="mt-4 space-y-3">
          {docs.map((doc) => (
            <div key={doc.filename} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slateink-700">{doc.filename}</p>
                  {doc.required ? (
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-600">
                      {t(lang, "provider_doc_required")}
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slateink-600">
                      {t(lang, "provider_doc_optional")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slateink-500">
                  {interpolate(t(lang, "provider_doc_status"), { status: statusLabel(doc.status) })}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  type="button"
                  onClick={() => setDocStatus(doc.filename, "ATTACHED")}
                  disabled={doc.status === "ATTACHED"}
                >
                  {doc.status === "ATTACHED" ? t(lang, "provider_doc_attached_label") : t(lang, "provider_doc_attach")}
                </Button>
                {!doc.required ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    type="button"
                    onClick={() => setDocStatus(doc.filename, "MISSING")}
                    disabled={doc.status === "MISSING"}
                  >
                    {t(lang, "provider_doc_missing")}
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slateink-500">
          {t(lang, "provider_evidence_preview")}
        </p>
        {docs.every((doc) => doc.status === "MISSING") ? (
          <p className="mt-3 text-sm text-slateink-500">{t(lang, "provider_no_files")}</p>
        ) : (
          <div className="mt-3 space-y-2">
            {docs.map((doc) => (
              <div key={doc.filename} className="flex items-center justify-between text-sm text-slateink-700">
                <span>{doc.filename}</span>
                <span className="text-xs text-slateink-500">
                  {doc.status === "MISSING" ? t(lang, "provider_doc_missing_label") : shortenHash(doc.hash)}
                </span>
              </div>
            ))}
          </div>
        )}
        {docs.some((doc) => doc.status !== "MISSING") ? (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slateink-600">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{t(lang, "provider_fingerprint")}</span>
              {combinedFingerprint ? (
                <button type="button" className="font-semibold text-slateink-700" onClick={copyFingerprint}>
                  {t(lang, "evidence_copy")}
                </button>
              ) : null}
            </div>
            <p className="mt-2 text-slateink-500">
              {combinedFingerprint ? shortenHash(combinedFingerprint) : t(lang, "provider_fingerprint_pending")}
            </p>
            <p className="mt-2 text-[11px] text-slateink-500">{t(lang, "evidence_offchain")}</p>
          </div>
        ) : null}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "provider_precheck_title")}</p>
            <p className="mt-2 text-sm text-slateink-500">{t(lang, "provider_precheck_desc")}</p>
          </div>
          <Button variant="secondary" size="sm" type="button" onClick={runPrecheck} disabled={precheckLoading}>
            {precheckLoading ? t(lang, "provider_precheck_processing") : t(lang, "provider_precheck_button")}
          </Button>
        </div>
        {precheck ? (
          <div className="mt-4 space-y-3 text-sm text-slateink-700">
            <div>
              <div className="flex items-center justify-between">
                <span>{t(lang, "ai_approve")}</span>
                <span className="font-semibold">{Math.round(precheck.approve * 100)}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-emerald-100">
                <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${precheck.approve * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span>{t(lang, "ai_need_info")}</span>
                <span className="font-semibold">{Math.round(precheck.needInfo * 100)}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-amber-100">
                <div className="h-2 rounded-full bg-amber-500" style={{ width: `${precheck.needInfo * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span>{t(lang, "ai_flag")}</span>
                <span className="font-semibold">{Math.round(precheck.flag * 100)}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-rose-100">
                <div className="h-2 rounded-full bg-rose-500" style={{ width: `${precheck.flag * 100}%` }} />
              </div>
            </div>
            {precheckIssue ? (
              <div className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs text-amber-700">
                <p className="font-semibold">{t(lang, "provider_ai_feedback_title")}</p>
                <p className="mt-1 text-amber-700">
                  {interpolate(t(lang, "provider_ai_feedback_missing"), { doc: precheckIssue.doc })}
                </p>
              </div>
            ) : null}
            <p className="text-xs text-slateink-500">{t(lang, "provider_precheck_disclaimer")}</p>
          </div>
        ) : (
          <p className="mt-4 text-xs text-slateink-500">{t(lang, "provider_precheck_hint")}</p>
        )}
      </div>

      <Button
        variant="primary"
        size="lg"
        type="submit"
        disabled={loading || docs.some((doc) => doc.required && doc.status === "MISSING")}
      >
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
