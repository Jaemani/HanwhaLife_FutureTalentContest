import Link from "next/link";
import { KpiCard } from "@/components/KpiCard";
import { ClaimsTabs } from "@/components/ClaimsTabs";
import { LanguageToggle } from "@/components/LanguageToggle";
import { listClaims } from "@/lib/store";
import { t } from "@/lib/i18n";
import { getLangFromCookies } from "@/lib/i18n-server";

export default function PayerDashboard({
  searchParams
}: {
  searchParams?: { kpi?: string; tab?: string; highlight?: string; autoOpen?: string };
}) {
  const claims = listClaims();
  const lang = getLangFromCookies();
  const kpiPulse = searchParams?.kpi === "attack";
  const cycleValue = kpiPulse ? "3.1" : "2.3";
  const cycleDelta = kpiPulse ? (lang === "ko" ? "+0.8회" : "+0.8 cycles") : t(lang, "payer_kpi_cycle_delta");

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "payer_tagline")}</p>
            <h1 className="mt-2 text-3xl font-semibold text-slateink-900">{t(lang, "payer_title")}</h1>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle lang={lang} />
            <Link
              href="/provider/new"
              className="rounded-full border border-slate-200 px-5 py-2 text-xs font-semibold text-slateink-700 transition hover:border-slate-300"
            >
              {t(lang, "payer_provider_portal")}
            </Link>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <KpiCard
            label={t(lang, "payer_kpi_auto_label")}
            value="68%"
            delta={t(lang, "payer_kpi_auto_delta")}
            period={t(lang, "payer_kpi_auto_period")}
          />
          <KpiCard
            label={t(lang, "payer_kpi_tat_label")}
            value="1.8 days"
            delta={t(lang, "payer_kpi_tat_delta")}
            period={t(lang, "payer_kpi_tat_period")}
          />
          <KpiCard
            label={t(lang, "payer_kpi_cycle_label")}
            value={cycleValue}
            delta={cycleDelta}
            period={t(lang, "payer_kpi_cycle_period")}
            highlight={kpiPulse}
          />
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slateink-900">{t(lang, "payer_claim_queues_title")}</h2>
            <p className="text-sm text-slateink-500">{t(lang, "payer_claim_queues_desc")}</p>
          </div>
          <ClaimsTabs claims={claims} lang={lang} />
        </section>
      </div>
    </main>
  );
}
