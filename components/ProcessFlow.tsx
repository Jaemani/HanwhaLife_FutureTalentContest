import { t, type Lang } from "@/lib/i18n";
import type { ScenarioConfig, ScenarioKey } from "@/lib/scenario";

const flowSteps = [
  { key: "submitted", titleKey: "pipeline_submitted" },
  { key: "ai", titleKey: "pipeline_ai" },
  { key: "proof", titleKey: "pipeline_proof" },
  { key: "decision", titleKey: "pipeline_decision" },
  { key: "payment", titleKey: "pipeline_payment" }
] as const;

const scenarioLabelKey: Record<ScenarioKey, "scenario_hybrid" | "scenario_onchain" | "scenario_noai"> = {
  hybrid: "scenario_hybrid",
  onchain: "scenario_onchain",
  noai: "scenario_noai"
};

const scenarioNoteKey: Record<ScenarioKey, "scenario_note_hybrid" | "scenario_note_onchain" | "scenario_note_noai"> = {
  hybrid: "scenario_note_hybrid",
  onchain: "scenario_note_onchain",
  noai: "scenario_note_noai"
};

export function ProcessFlow({
  lang,
  scenario,
  scenarioKey
}: {
  lang: Lang;
  scenario: ScenarioConfig;
  scenarioKey: ScenarioKey;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "pipeline_title")}</p>
          <p className="mt-2 text-sm text-slateink-500">{t(lang, scenarioNoteKey[scenarioKey])}</p>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slateink-600">
          {t(lang, scenarioLabelKey[scenarioKey])}
        </div>
      </div>
      <div className="relative mt-6">
        <div className="absolute left-0 right-0 top-5 h-[2px] bg-slate-200" />
        <div className="grid grid-cols-5 gap-4">
          {flowSteps.map((step) => {
            const state = scenario.pipeline[step.key];
            const isOnChain = state === "on";
            return (
              <div key={step.key} className="relative text-center">
                <div
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold shadow-soft transition ${
                    isOnChain
                      ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slateink-500"
                  }`}
                >
                  {isOnChain ? "On" : "Off"}
                </div>
                <p className="mt-3 text-xs font-semibold text-slateink-700">{t(lang, step.titleKey)}</p>
                <span
                  className={`mt-2 inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${
                    isOnChain ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slateink-600"
                  }`}
                >
                  {isOnChain ? t(lang, "pipeline_onchain") : t(lang, "pipeline_offchain")}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
