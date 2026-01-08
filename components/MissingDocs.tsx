"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Claim } from "@/lib/store";
import { shortenHash } from "@/lib/utils";
import { t, type Lang } from "@/lib/i18n";

async function hashFile(file: File) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(digest));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function MissingDocs({ claim, lang }: { claim: Claim; lang: Lang }) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [pendingDocs, setPendingDocs] = useState<{ docId: string; filename: string; hash: string }[]>([]);

  const missingDocs = claim.docs.filter((doc) => doc.required && !doc.hash);
  const missingNames = missingDocs.map((doc) => doc.filename);

  const handleUpload = async (file: File, docId: string) => {
    setUploading(true);
    const hash = await hashFile(file);
    setPendingDocs((prev) => {
      const filtered = prev.filter((doc) => doc.docId !== docId);
      return [...filtered, { docId, filename: file.name, hash }];
    });
    setUploading(false);
  };

  const handleResubmit = async () => {
    if (pendingDocs.length === 0) return;
    setUploading(true);
    await fetch(`/api/claims/${claim.claimId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "RESUBMIT", docs: pendingDocs })
    });
    router.refresh();
    setUploading(false);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/70 bg-white/80 p-6 shadow-soft">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "missing_docs_title")}</p>
        <h3 className="mt-2 text-lg font-semibold text-slateink-900">{t(lang, "missing_docs_subtitle")}</h3>
      </div>
      {missingDocs.length === 0 ? (
        <p className="text-sm text-slateink-500">{t(lang, "missing_docs_all")}</p>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-xs text-amber-700">
            <p className="text-sm font-semibold text-amber-700">{t(lang, "missing_ai_title")}</p>
            <p className="mt-1 text-xs text-amber-600">{t(lang, "missing_ai_desc")}</p>
            <div className="mt-3 space-y-2 text-xs text-amber-700">
              <p>
                <span className="font-semibold">{t(lang, "missing_ai_reason")}:</span>{" "}
                {missingNames.join(", ")} {t(lang, "missing_docs_awaiting")}
              </p>
              <p>
                <span className="font-semibold">{t(lang, "missing_ai_tip")}:</span>{" "}
                {lang === "ko"
                  ? "진단명/방문일/영수증을 포함한 서류를 업로드하세요."
                  : "Upload docs including diagnosis, visit date, and receipt."}
              </p>
            </div>
          </div>
          {missingDocs.map((doc) => (
            <div key={doc.docId} className="rounded-xl border border-slate-100 p-4">
              <p className="text-sm font-semibold text-slateink-700">{doc.filename}</p>
              <p className="text-xs text-slateink-500">
                {t(lang, "missing_docs_doc_id")} {doc.docId}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <input
                  type="file"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) handleUpload(file, doc.docId);
                  }}
                />
                <span className="text-xs text-slateink-500">
                  {pendingDocs.find((item) => item.docId === doc.docId)
                    ? `${t(lang, "missing_docs_ready")} ${shortenHash(
                        pendingDocs.find((item) => item.docId === doc.docId)?.hash || ""
                      )}`
                    : t(lang, "missing_docs_awaiting")}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      <Button variant="secondary" size="sm" onClick={handleResubmit} disabled={uploading || pendingDocs.length === 0}>
        {uploading ? t(lang, "missing_docs_uploading") : t(lang, "missing_docs_resubmit")}
      </Button>
      <p className="text-xs text-slateink-500">
        {t(lang, "missing_docs_fingerprint")} {shortenHash(claim.docs[0]?.hash || "pending")}
      </p>
    </div>
  );
}
