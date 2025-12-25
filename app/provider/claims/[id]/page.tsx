import Link from "next/link";
import { notFound } from "next/navigation";
import { getClaim } from "@/lib/store";
import { MissingDocs } from "@/components/MissingDocs";
import { Badge } from "@/components/ui/badge";
import { LanguageToggle } from "@/components/LanguageToggle";
import { statusLabel, t } from "@/lib/i18n";
import { getLangFromCookies } from "@/lib/i18n-server";

export default function ProviderClaim({ params }: { params: { id: string } }) {
  const claim = getClaim(params.id);
  const lang = getLangFromCookies();
  if (!claim) notFound();

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/provider/new" className="text-xs font-semibold text-slateink-500 hover:text-slateink-900">
              {t(lang, "provider_back")}
            </Link>
            <h1 className="mt-2 text-3xl font-semibold text-slateink-900">{claim.claimId}</h1>
            <p className="mt-1 text-sm text-slateink-500">{t(lang, "provider_claim_status")}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle lang={lang} />
            <Badge tone={claim.status === "NEED_INFO" ? "warning" : claim.status === "FLAGGED" ? "danger" : "neutral"}>
              {statusLabel(lang, claim.status)}
            </Badge>
          </div>
        </header>

        <MissingDocs claim={claim} lang={lang} />
      </div>
    </main>
  );
}
