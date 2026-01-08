import { t, type Lang } from "@/lib/i18n";

export function AiDistributionCard({
  detected,
  lang
}: {
  detected: number;
  lang: Lang;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "ai_anomaly_title")}</p>
      <p className="mt-2 text-sm text-slateink-500">{t(lang, "ai_anomaly_desc")}</p>
      <div className="mt-4 space-y-3 text-sm text-slateink-700">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            {t(lang, "ai_anomaly_detected")}
          </span>
          <span className="font-semibold">
            {detected} {t(lang, "ai_anomaly_units")}
          </span>
        </div>
      </div>
    </div>
  );
}
