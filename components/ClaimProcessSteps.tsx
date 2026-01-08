"use client";

import { useMemo, useState } from "react";
import { interpolate, t, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type StepOption = { label: string; value: string; helper?: string };

type Step = {
  key: string;
  title: string;
  prompt: string;
  options?: StepOption[];
  input?: { placeholder: string; whenValue?: string };
  note?: string;
};

const stepsKo: Step[] = [
  {
    key: "claimant",
    title: "청구 대상",
    prompt: "누구의 보험금을 청구하나요?",
    options: [
      { label: "본인", value: "self" },
      { label: "대리 청구", value: "proxy" }
    ],
    input: { placeholder: "예: 부모, 배우자, 자녀", whenValue: "proxy" },
    note: "대리 청구일 경우 관계를 입력해주세요."
  },
  {
    key: "identity",
    title: "본인인증",
    prompt: "민감정보 입력 없이 인증을 시뮬레이션합니다.",
    options: [
      { label: "휴대폰 인증 완료", value: "phone_ok" },
      { label: "공인 인증 완료", value: "cert_ok" }
    ],
    note: "동의 내역만 온체인에 기록됩니다."
  },
  {
    key: "reason",
    title: "청구 사유",
    prompt: "보험금 청구 사유를 선택해주세요.",
    options: [
      { label: "질병", value: "illness", helper: "일반 질병" },
      { label: "재해", value: "accident", helper: "상해/사고" }
    ]
  },
  {
    key: "visit_type",
    title: "병원 방문 유형",
    prompt: "어떤 유형으로 방문하셨나요?",
    options: [
      { label: "외래", value: "outpatient" },
      { label: "입원", value: "inpatient" },
      { label: "약국", value: "pharmacy" },
      { label: "직접 입력", value: "direct" }
    ],
    input: { placeholder: "예: 응급실, 물리치료", whenValue: "direct" },
    note: "AI가 방문 유형에 맞는 서류를 추천합니다."
  },
  {
    key: "incident",
    title: "사고/진단 정보",
    prompt: "진단명 카테고리를 선택해주세요.",
    options: [
      { label: "골절", value: "fracture" },
      { label: "감기/호흡기", value: "cold" },
      { label: "두통/신경계", value: "headache" },
      { label: "피부질환", value: "skin" },
      { label: "기타(직접 입력)", value: "other" }
    ],
    input: { placeholder: "진단명을 직접 입력하세요", whenValue: "other" },
    note: "선택/입력된 진단명으로 필요 서류를 예측합니다."
  },
  {
    key: "incident_type",
    title: "사고 유형 입력",
    prompt: "사고 유형을 입력해주세요.",
    input: { placeholder: "예: 낙상, 교통사고" },
    note: "AI가 입력 후보를 자동 완성합니다."
  }
];

const stepsEn: Step[] = [
  {
    key: "claimant",
    title: "Claimant",
    prompt: "Whose claim is this for?",
    options: [
      { label: "Self", value: "self" },
      { label: "Proxy claim", value: "proxy" }
    ],
    input: { placeholder: "Relationship to claimant", whenValue: "proxy" },
    note: "Provide relationship for proxy claims."
  },
  {
    key: "identity",
    title: "Identity verification",
    prompt: "No sensitive input. Verification is simulated.",
    options: [
      { label: "Phone verified", value: "phone_ok" },
      { label: "Certificate verified", value: "cert_ok" }
    ],
    note: "Only consent proof is recorded on-chain."
  },
  {
    key: "reason",
    title: "Claim reason",
    prompt: "Select the reason for your claim.",
    options: [
      { label: "Illness", value: "illness", helper: "General illness" },
      { label: "Accident", value: "accident", helper: "Injury / incident" }
    ]
  },
  {
    key: "visit_type",
    title: "Visit type",
    prompt: "Select visit type.",
    options: [
      { label: "Outpatient", value: "outpatient" },
      { label: "Inpatient", value: "inpatient" },
      { label: "Pharmacy", value: "pharmacy" },
      { label: "Type manually", value: "direct" }
    ],
    input: { placeholder: "e.g., Emergency, therapy", whenValue: "direct" },
    note: "AI suggests docs based on visit type."
  },
  {
    key: "incident",
    title: "Incident / diagnosis",
    prompt: "Select diagnosis category.",
    options: [
      { label: "Fracture", value: "fracture" },
      { label: "Cold / Respiratory", value: "cold" },
      { label: "Headache / Neuro", value: "headache" },
      { label: "Skin condition", value: "skin" },
      { label: "Other (type)", value: "other" }
    ],
    input: { placeholder: "Type diagnosis name", whenValue: "other" },
    note: "AI suggests required docs by diagnosis."
  },
  {
    key: "incident_type",
    title: "Incident type",
    prompt: "Enter incident type (if applicable).",
    input: { placeholder: "e.g., Fall, traffic accident" },
    note: "AI suggests inputs based on history."
  }
];

export function ClaimProcessSteps({ lang }: { lang: Lang }) {
  const steps = lang === "ko" ? stepsKo : stepsEn;
  const insurers = [
    "한화생명",
    "AIA생명보험",
    "삼성생명",
    "교보생명",
    "ABL생명",
    "메트라이프생명보험",
    "라이나 생명보험",
    "DB손해보험",
    "현대해상",
    "KB손해보험",
    "삼성화재"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selection, setSelection] = useState<Record<string, { label: string; value: string }>>({});
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);
  const [selectedInsurer, setSelectedInsurer] = useState(insurers[0]);

  const current = steps[currentIndex];
  const isComplete = currentIndex === steps.length - 1;
  const progress = ((currentIndex + 1) / steps.length) * 100;

  const summary = useMemo(() => {
    return steps
      .filter((step) => selection[step.key] || inputs[step.key])
      .map((step) => ({
        title: step.title,
        value: inputs[step.key] || selection[step.key]?.label || ""
      }));
  }, [inputs, selection, steps]);

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "claim_flow_title")}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slateink-600">
          {interpolate(t(lang, "claim_flow_step"), { index: currentIndex + 1 })}
        </span>
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-hanwha-orange" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-6">
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slateink-900">{current.title}</p>
          <p className="mt-2 text-xs text-slateink-500">{current.prompt}</p>
          <div className="mt-4">
            <p className="text-xs font-semibold text-slateink-600">청구 보험사 선택</p>
            <select
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateink-700 focus:border-slate-400 focus:outline-none"
              value={selectedInsurer}
              onChange={(event) => setSelectedInsurer(event.target.value)}
            >
              {insurers.map((insurer) => (
                <option key={insurer} value={insurer}>
                  {insurer}
                </option>
              ))}
            </select>
          </div>
          {current.options ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {current.options.map((option) => {
                const active = selection[current.key]?.value === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setSelection((prev) => ({ ...prev, [current.key]: { value: option.value, label: option.label } }))
                    }
                    className={cn(
                      "rounded-xl border px-4 py-3 text-left text-sm transition",
                      active
                        ? "border-hanwha-orange bg-white text-slateink-900 shadow-soft"
                        : "border-slate-200 bg-white text-slateink-600 hover:border-slate-300"
                    )}
                  >
                    <p className="font-semibold">{option.label}</p>
                    {option.helper ? <p className="mt-1 text-xs text-slateink-500">{option.helper}</p> : null}
                  </button>
                );
              })}
            </div>
          ) : null}
          {current.input && (!current.input.whenValue || selection[current.key]?.value === current.input.whenValue) ? (
            <div className="mt-4">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateink-700 focus:border-slate-400 focus:outline-none"
                placeholder={current.input.placeholder}
                value={inputs[current.key] ?? ""}
                onChange={(event) =>
                  setInputs((prev) => ({
                    ...prev,
                    [current.key]: event.target.value
                  }))
                }
              />
            </div>
          ) : null}
          {current.note ? <p className="mt-4 text-xs text-slateink-500">{current.note}</p> : null}
          <div className="mt-5 flex items-center justify-between">
            <Button
              variant="secondary"
              size="sm"
              type="button"
              onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
              disabled={currentIndex === 0}
            >
              {t(lang, "claim_flow_back")}
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="button"
              onClick={() => {
                if (isComplete) {
                  setCompleted(true);
                  return;
                }
                setCompleted(false);
                setCurrentIndex((prev) => Math.min(prev + 1, steps.length - 1));
              }}
            >
              {isComplete ? t(lang, "claim_flow_complete") : t(lang, "claim_flow_next")}
            </Button>
          </div>
        </div>
        {completed ? (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-xs text-emerald-700">
            {t(lang, "claim_flow_complete_note")}
          </div>
        ) : null}
      </div>
    </div>
  );
}
