import Link from "next/link";
import { notFound } from "next/navigation";
import { getClaim } from "@/lib/store";
import { Timeline } from "@/components/Timeline";
import { EvidenceStatus } from "@/components/EvidenceStatus";
import { DecisionPanel } from "@/components/DecisionPanel";
import { EvidenceDrawer } from "@/components/EvidenceDrawer";
import { Badge } from "@/components/ui/badge";
import { LanguageToggle } from "@/components/LanguageToggle";
import { interpolate, statusLabel, t } from "@/lib/i18n";
import { getLangFromCookies } from "@/lib/i18n-server";
import { AiDecisionCard } from "@/components/AiDecisionCard";

export default function ClaimDetail({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams?: { open?: string };
}) {
  const claim = getClaim(params.id);
  const lang = getLangFromCookies();
  const autoOpen = searchParams?.open === "1";

  if (!claim) notFound();

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/payer" className="text-xs font-semibold text-slateink-500 hover:text-slateink-900">
              {t(lang, "claim_back_dashboard")}
            </Link>
            <h1 className="mt-2 text-2xl font-semibold text-slateink-900">{claim.claimId}</h1>
            <p className="mt-1 text-sm text-slateink-500">
              {interpolate(t(lang, "claim_provider_amount"), {
                provider: claim.providerId,
                amount: claim.amount.toLocaleString()
              })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge tone={claim.status === "FLAGGED" ? "danger" : claim.status === "NEED_INFO" ? "warning" : "success"}>
              {statusLabel(lang, claim.status)}
            </Badge>
            <LanguageToggle lang={lang} />
            <EvidenceDrawer claim={claim} lang={lang} autoOpen={autoOpen} />
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_2fr_1fr]">
          <div className="rounded-2xl border border-white/70 bg-white/80 p-6 shadow-soft">
            <Timeline claim={claim} lang={lang} />
          </div>
          <div className="space-y-6">
            <AiDecisionCard claim={claim} lang={lang} />
            <EvidenceStatus claim={claim} lang={lang} />
          </div>
          <DecisionPanel claim={claim} lang={lang} />
        </div>
      </div>
    </main>
  );
}
