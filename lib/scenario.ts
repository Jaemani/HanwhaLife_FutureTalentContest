export type ScenarioKey = "hybrid" | "onchain" | "noai";

export type ScenarioConfig = {
  autoApproval: string;
  tat: string;
  cycleCount: string;
  cycleDelta: string;
  note: string;
  costIndex: number;
  manualTouches: number;
  anomalyDetected: number;
  feedbackApplied: number;
  distribution: { approve: number; needInfo: number; flag: number };
  queueMix: { auto: number; need: number; flagged: number };
  pipeline: {
    submitted: "on" | "off";
    ai: "on" | "off";
    proof: "on" | "off";
    decision: "on" | "off";
    payment: "on" | "off";
  };
};

export const scenarioDefaults: Record<ScenarioKey, ScenarioConfig> = {
  hybrid: {
    autoApproval: "68%",
    tat: "1.8 days",
    cycleCount: "2.3",
    cycleDelta: "-1.2 cycles",
    note: "Hybrid (off-chain docs + on-chain proofs).",
    costIndex: 100,
    manualTouches: 1.4,
    anomalyDetected: 18,
    feedbackApplied: 7,
    distribution: { approve: 0.59, needInfo: 0.22, flag: 0.19 },
    queueMix: { auto: 5, need: 2, flagged: 2 },
    pipeline: { submitted: "off", ai: "off", proof: "on", decision: "off", payment: "on" }
  },
  onchain: {
    autoApproval: "60%",
    tat: "2.6 days",
    cycleCount: "2.9",
    cycleDelta: "+0.6 cycles",
    note: "All-on-chain logging adds cost and delay.",
    costIndex: 148,
    manualTouches: 2.1,
    anomalyDetected: 14,
    feedbackApplied: 5,
    distribution: { approve: 0.52, needInfo: 0.28, flag: 0.2 },
    queueMix: { auto: 4, need: 3, flagged: 2 },
    pipeline: { submitted: "on", ai: "on", proof: "on", decision: "on", payment: "on" }
  },
  noai: {
    autoApproval: "42%",
    tat: "3.4 days",
    cycleCount: "3.8",
    cycleDelta: "+1.5 cycles",
    note: "Manual review without AI guidance.",
    costIndex: 172,
    manualTouches: 3.2,
    anomalyDetected: 6,
    feedbackApplied: 0,
    distribution: { approve: 0.38, needInfo: 0.36, flag: 0.26 },
    queueMix: { auto: 2, need: 4, flagged: 3 },
    pipeline: { submitted: "off", ai: "off", proof: "off", decision: "off", payment: "on" }
  }
};
