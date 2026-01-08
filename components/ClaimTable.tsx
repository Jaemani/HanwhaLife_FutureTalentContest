import Link from "next/link";
import { Claim } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatFlagged, statusLabel, t, type Lang } from "@/lib/i18n";

type FlagTone = "success" | "warning" | "danger" | "neutral";

const statusTone: Record<string, FlagTone> = {
  FAST_TRACK: "success",
  PAID: "success",
  APPROVED: "success",
  NEED_INFO: "warning",
  FLAGGED: "danger",
  SUBMITTED: "neutral",
  RESUBMITTED: "neutral",
  VALIDATED: "neutral"
};

const flagTone: Record<string, FlagTone> = {
  DUPLICATE: "danger",
  TAMPERED: "danger",
  MISSING_DOC: "warning",
  POLICY_MISMATCH: "danger"
};

export function ClaimTable({
  claims,
  lang,
  highlightId
}: {
  claims: Claim[];
  lang: Lang;
  highlightId?: string;
}) {
  const locale = lang === "ko" ? "ko-KR" : "en-US";
  const flagLabels: Record<string, string> = {
    DUPLICATE: t(lang, "flag_duplicate"),
    TAMPERED: t(lang, "flag_tampered"),
    MISSING_DOC: t(lang, "flag_missing"),
    POLICY_MISMATCH: t(lang, "flag_policy")
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/70 bg-white/80 shadow-soft">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slateink-500">
          <tr>
            <th className="px-6 py-4">{t(lang, "table_claim_id")}</th>
            <th className="px-6 py-4">{t(lang, "table_provider")}</th>
            <th className="px-6 py-4">{t(lang, "table_amount")}</th>
            <th className="px-6 py-4">{t(lang, "table_status")}</th>
            <th className="px-6 py-4">{t(lang, "table_flags")}</th>
            <th className="px-6 py-4">{t(lang, "table_updated")}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {claims.map((claim) => (
            <tr
              key={claim.claimId}
              id={`claim-${claim.claimId}`}
              className={cn(
                "transition hover:bg-slate-50",
                highlightId === claim.claimId && "bg-slate-50 ring-1 ring-slate-300/70"
              )}
            >
              <td className="px-6 py-4 font-semibold text-slateink-900">
                <Link className="hover:underline" href={`/payer/claims/${claim.claimId}`}>
                  {claim.claimId}
                </Link>
              </td>
              <td className="px-6 py-4 text-slateink-700">{claim.providerId}</td>
              <td className="px-6 py-4 text-slateink-700">
                {claim.amount.toLocaleString()} KRW
              </td>
              <td className="px-6 py-4">
                <Badge tone={statusTone[claim.status] ?? "neutral"}>{statusLabel(lang, claim.status)}</Badge>
              </td>
              <td className="px-6 py-4 text-slateink-500">
                {claim.flags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {claim.flags.map((flag, index) => (
                      <Badge key={`${flag.reason}-${index}`} tone={flagTone[flag.reason] ?? "neutral"}>
                        {flagLabels[flag.reason] ?? flag.reason}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  "-"
                )}
                {claim.flags.length > 0 ? (
                  <p className="mt-2 text-xs text-rose-600">{formatFlagged(lang, claim.flags.length)}</p>
                ) : null}
              </td>
              <td className="px-6 py-4 text-slateink-500">
                {new Date(claim.submittedAt).toLocaleDateString(locale)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
