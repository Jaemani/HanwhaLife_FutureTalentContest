import { Claim } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { statusLabel, t, type Lang } from "@/lib/i18n";

export function Timeline({ claim, lang }: { claim: Claim; lang: Lang }) {
  const locale = lang === "ko" ? "ko-KR" : "en-US";
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slateink-700">{t(lang, "timeline_title")}</h3>
      <div className="space-y-4">
        {claim.timeline.map((step, index) => (
          <div key={`${step.status}-${index}`} className="flex items-start gap-3">
            <div className="mt-1 h-3 w-3 rounded-full bg-slate-300" />
            <div>
              <Badge tone={step.status === "FLAGGED" ? "danger" : step.status === "NEED_INFO" ? "warning" : "neutral"}>
                {statusLabel(lang, step.status)}
              </Badge>
              <p className="mt-1 text-xs text-slateink-500">
                {new Date(step.at).toLocaleString(locale)} · {step.actor}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
