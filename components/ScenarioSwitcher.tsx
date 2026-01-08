"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { t, type I18nKey, type Lang } from "@/lib/i18n";
import type { ScenarioKey } from "@/lib/scenario";

const options: { key: ScenarioKey; labelKey: I18nKey }[] = [
  { key: "hybrid", labelKey: "scenario_hybrid" },
  { key: "onchain", labelKey: "scenario_onchain" },
  { key: "noai", labelKey: "scenario_noai" }
];

export function ScenarioSwitcher({ lang, value }: { lang: Lang; value: ScenarioKey }) {
  const router = useRouter();
  const params = useSearchParams();

  const setScenario = (next: ScenarioKey) => {
    const newParams = new URLSearchParams(params.toString());
    newParams.set("scenario", next);
    router.push(`/payer?${newParams.toString()}`);
  };

  return (
    <div className="inline-flex rounded-full bg-slate-100 p-1 text-xs font-semibold text-slateink-500">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          onClick={() => setScenario(option.key)}
          className={cn(
            "rounded-full px-4 py-2 transition",
            value === option.key ? "bg-white text-slateink-900 shadow-soft" : "hover:text-slateink-900"
          )}
        >
          {t(lang, option.labelKey)}
        </button>
      ))}
    </div>
  );
}
