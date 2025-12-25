import { Claim } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { t, type Lang } from "@/lib/i18n";

export function EvidenceStatus({ claim, lang }: { claim: Claim; lang: Lang }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slateink-700">{t(lang, "evidence_status_title")}</h3>
        <p className="text-xs text-slateink-500">{t(lang, "evidence_status_subtitle")}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {claim.docs.map((doc) => {
          const missing = doc.required && !doc.hash;
          const tone = missing ? "warning" : doc.integrity === "MISMATCHED" ? "danger" : "success";
          const label = missing
            ? t(lang, "doc_missing")
            : doc.integrity === "MISMATCHED"
              ? t(lang, "doc_tampered")
              : t(lang, "doc_verified");
          return (
            <div
              key={doc.docId}
              className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft transition hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slateink-900">{doc.filename}</p>
                <Badge tone={tone}>{label}</Badge>
              </div>
              <p className="mt-2 text-xs text-slateink-500">
                {t(lang, "missing_docs_doc_id")} {doc.docId}
              </p>
              <p className="mt-2 text-xs text-slateink-500">
                {missing ? t(lang, "doc_awaiting") : t(lang, "doc_offchain_note")}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
