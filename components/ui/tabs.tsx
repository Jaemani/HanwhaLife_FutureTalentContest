import * as React from "react";
import { cn } from "@/lib/utils";

export type TabsProps = {
  tabs: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
};

export function Tabs({ tabs, value, onChange }: TabsProps) {
  return (
    <div className="inline-flex rounded-full bg-slate-100 p-1">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={cn(
            "rounded-full px-4 py-2 text-xs font-semibold transition",
            value === tab.value
              ? "bg-white text-slateink-900 shadow-soft"
              : "text-slateink-500 hover:text-slateink-900"
          )}
          onClick={() => onChange(tab.value)}
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
