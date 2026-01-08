import { t, type Lang } from "@/lib/i18n";

export function QueueMixCard({
  auto,
  need,
  flagged,
  baseline,
  feedbackApplied,
  lang
}: {
  auto: number;
  need: number;
  flagged: number;
  baseline: { auto: number; need: number; flagged: number };
  feedbackApplied: number;
  lang: Lang;
}) {
  const total = Math.max(auto + need + flagged, 1);
  const baselineTotal = Math.max(baseline.auto + baseline.need + baseline.flagged, 1);
  const toPercent = (value: number) => Math.round((value / total) * 100);
  const toBaselinePercent = (value: number) => Math.round((value / baselineTotal) * 100);
  const deltaLabel = (currentValue: number, baselineValue: number) => {
    const delta = toPercent(currentValue) - toBaselinePercent(baselineValue);
    const sign = delta >= 0 ? "+" : "";
    return `${sign}${delta}pp`;
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "queue_mix_title")}</p>
      <p className="mt-2 text-sm text-slateink-500">{t(lang, "queue_mix_vs_baseline")}</p>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="flex h-full">
          <span className="h-full bg-emerald-500" style={{ width: `${toPercent(auto)}%` }} />
          <span className="h-full bg-amber-500" style={{ width: `${toPercent(need)}%` }} />
          <span className="h-full bg-rose-500" style={{ width: `${toPercent(flagged)}%` }} />
        </div>
      </div>
      <div className="mt-4 space-y-2 text-sm text-slateink-700">
        <div className="flex items-center justify-between">
          <span>{t(lang, "queue_auto")}</span>
          <span className="flex items-center gap-2 font-semibold">
            {auto} ({toPercent(auto)}%)
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              {deltaLabel(auto, baseline.auto)}
            </span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>{t(lang, "queue_need")}</span>
          <span className="flex items-center gap-2 font-semibold">
            {need} ({toPercent(need)}%)
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
              {deltaLabel(need, baseline.need)}
            </span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>{t(lang, "queue_flagged")}</span>
          <span className="flex items-center gap-2 font-semibold">
            {flagged} ({toPercent(flagged)}%)
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
              {deltaLabel(flagged, baseline.flagged)}
            </span>
          </span>
        </div>
      </div>
      {feedbackApplied > 0 ? (
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slateink-600">
          {t(lang, "queue_mix_feedback")}
          <span className="ml-1 font-semibold text-slateink-700">{feedbackApplied}</span>
          {t(lang, "queue_mix_feedback_unit")}
        </div>
      ) : null}
    </div>
  );
}
