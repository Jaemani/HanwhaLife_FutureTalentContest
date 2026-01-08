import { Claim } from "@/lib/store";
import { t, type Lang } from "@/lib/i18n";

function percent(value: number) {
  return Math.round(value * 100);
}

export function AiDecisionCard({ claim, lang }: { claim: Claim; lang: Lang }) {
  const { approve, needInfo, flag } = claim.aiPrediction;
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "ai_probability_title")}</p>
          <p className="mt-2 text-sm text-slateink-500">{t(lang, "ai_probability_desc")}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slateink-600">AI</span>
      </div>
      <div className="mt-4 space-y-3 text-sm text-slateink-700">
        <div>
          <div className="flex items-center justify-between">
            <span>{t(lang, "ai_approve")}</span>
            <span className="font-semibold">{percent(approve)}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-emerald-100">
            <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${percent(approve)}%` }} />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span>{t(lang, "ai_need_info")}</span>
            <span className="font-semibold">{percent(needInfo)}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-amber-100">
            <div className="h-2 rounded-full bg-amber-500" style={{ width: `${percent(needInfo)}%` }} />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span>{t(lang, "ai_flag")}</span>
            <span className="font-semibold">{percent(flag)}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-rose-100">
            <div className="h-2 rounded-full bg-rose-500" style={{ width: `${percent(flag)}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
