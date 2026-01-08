import { t, type Lang } from "@/lib/i18n";
import { scenarioDefaults, type ScenarioKey } from "@/lib/scenario";

export function ScenarioPanel({ scenario, lang }: { scenario: ScenarioKey; lang: Lang }) {
  const data = scenarioDefaults[scenario];
  const noteKey =
    scenario === "hybrid"
      ? "scenario_note_hybrid"
      : scenario === "onchain"
        ? "scenario_note_onchain"
        : "scenario_note_noai";

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "scenario_label")}</p>
      <p className="mt-2 text-sm text-slateink-500">{t(lang, noteKey)}</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
          <p className="text-xs font-semibold text-slateink-500">{t(lang, "scenario_cost_index")}</p>
          <p className="mt-2 text-2xl font-semibold text-slateink-900">{data.costIndex}</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
          <p className="text-xs font-semibold text-slateink-500">{t(lang, "scenario_manual_touches")}</p>
          <p className="mt-2 text-2xl font-semibold text-slateink-900">
            {lang === "ko" ? `${data.manualTouches} / 건` : `${data.manualTouches} / claim`}
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slateink-500">{t(lang, "compare_kpi_note")}</p>
    </div>
  );
}
