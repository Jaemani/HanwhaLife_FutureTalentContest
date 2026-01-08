import Link from "next/link";
import { KpiCard } from "@/components/KpiCard";
import { ClaimsTabs } from "@/components/ClaimsTabs";
import { LanguageToggle } from "@/components/LanguageToggle";
import { listClaims } from "@/lib/store";
import { t } from "@/lib/i18n";
import { getLangFromCookies } from "@/lib/i18n-server";
import { ScenarioSwitcher } from "@/components/ScenarioSwitcher";
import { ScenarioPanel } from "@/components/ScenarioPanel";
import { AiDistributionCard } from "@/components/AiDistributionCard";
import { ProcessFlow } from "@/components/ProcessFlow";
import { scenarioDefaults, type ScenarioKey } from "@/lib/scenario";
import { QueueMixCard } from "@/components/QueueMixCard";

export default function PayerDashboard({
  searchParams
}: {
  searchParams?: { tab?: string; highlight?: string; autoOpen?: string; scenario?: string };
}) {
  const claims = listClaims();
  const lang = getLangFromCookies();
  const scenarioKey = (searchParams?.scenario as ScenarioKey) || "hybrid";
  const scenarioData = scenarioDefaults[scenarioKey];
  const cycleValue = scenarioData.cycleCount;
  const parsePercent = (value: string) => Number(value.replace("%", ""));
  const parseNumber = (value: string) => Number(value);
  const baseline = scenarioDefaults.noai;
  const autoDiff = parsePercent(scenarioData.autoApproval) - parsePercent(baseline.autoApproval);
  const cycleDiff = parseNumber(baseline.cycleCount) - parseNumber(scenarioData.cycleCount);
  const cycleDeltaMap = {
    hybrid: t(lang, "payer_kpi_cycle_delta"),
    onchain: lang === "ko" ? "+0.6회" : "+0.6 cycles",
    noai: lang === "ko" ? "+1.5회" : "+1.5 cycles"
  };
  const cycleDelta = cycleDeltaMap[scenarioKey];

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
            value={scenarioData.autoApproval}
            delta={t(lang, "payer_kpi_auto_delta")}
            period={t(lang, "payer_kpi_auto_period")}
          />
          <KpiCard
            label={t(lang, "payer_kpi_tat_label")}
            value={scenarioData.tat}
            delta={t(lang, "payer_kpi_tat_delta")}
            period={t(lang, "payer_kpi_tat_period")}
          />
          <KpiCard
            label={t(lang, "payer_kpi_cycle_label")}
            value={cycleValue}
            delta={cycleDelta}
            period={t(lang, "payer_kpi_cycle_period")}
          />
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slateink-900">{t(lang, "scenario_label")}</h2>
              <p className="text-sm text-slateink-500">{t(lang, "payer_claim_queues_desc")}</p>
            </div>
            <ScenarioSwitcher lang={lang} value={scenarioKey} />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <ScenarioPanel scenario={scenarioKey} lang={lang} />
            <AiDistributionCard
              detected={scenarioData.anomalyDetected}
              lang={lang}
            />
            <QueueMixCard
              auto={scenarioData.queueMix.auto}
              need={scenarioData.queueMix.need}
              flagged={scenarioData.queueMix.flagged}
              baseline={baseline.queueMix}
              feedbackApplied={scenarioData.feedbackApplied}
              lang={lang}
            />
          </div>
          <ProcessFlow lang={lang} scenario={scenarioData} scenarioKey={scenarioKey} />
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slateink-900">{t(lang, "payer_claim_queues_title")}</h2>
              <p className="text-sm text-slateink-500">{t(lang, "queue_live_note")}</p>
            </div>
            <p className="text-sm text-slateink-500">{t(lang, "payer_claim_queues_desc")}</p>
          </div>
          <ClaimsTabs claims={claims} lang={lang} queueMix={scenarioData.queueMix} />
        </section>
      </div>
    </main>
  );
}
