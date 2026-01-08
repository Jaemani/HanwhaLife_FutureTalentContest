import { randomUUID } from "crypto";

export type ClaimStatus =
  | "SUBMITTED"
  | "VALIDATED"
  | "NEED_INFO"
  | "RESUBMITTED"
  | "FAST_TRACK"
  | "FLAGGED"
  | "APPROVED"
  | "PAID";

export type FlagReason = "DUPLICATE" | "TAMPERED" | "MISSING_DOC" | "POLICY_MISMATCH";

export type EvidenceDoc = {
  docId: string;
  filename: string;
  required: boolean;
  offchainUrl: string;
  hash: string;
  integrity: "MATCHED" | "MISMATCHED";
};

export type ClaimEvent = {
  type: "ClaimSubmitted" | "ClaimDecisioned" | "PaymentIssued";
  timestamp: string;
  actor: "PROVIDER" | "PAYER" | "SYSTEM";
};

export type Claim = {
  claimId: string;
  patientKey: string;
  providerId: string;
  payerId: string;
  amount: number;
  submittedAt: string;
  status: ClaimStatus;
  aiPrediction: { approve: number; needInfo: number; flag: number };
  docs: EvidenceDoc[];
  flags: { reason: FlagReason; note: string; createdAt: string }[];
  decision?: { code: "APPROVE" | "REQUEST_INFO" | "ROUTE_REVIEW"; reasonCode?: string; at: string };
  timeline: { status: ClaimStatus; at: string; actor: "PROVIDER" | "PAYER" | "SYSTEM" }[];
  events: ClaimEvent[];
};

const now = () => new Date().toISOString();

const seedClaims: Claim[] = [
  {
    claimId: "CLM-2025-001",
    patientKey: "PT-AX9",
    providerId: "SeoulMed-01",
    payerId: "HanwhaLife",
    amount: 860000,
    submittedAt: "2025-08-02T08:25:00.000Z",
    status: "FAST_TRACK",
    aiPrediction: { approve: 0.82, needInfo: 0.12, flag: 0.06 },
    docs: [
      {
        docId: "DOC-01",
        filename: "visit-note.pdf",
        required: true,
        offchainUrl: "/mock/visit-note.pdf",
        hash: "aefc0a1988b42d39f2e8a4f5d2b1e1f9",
        integrity: "MATCHED"
      },
      {
        docId: "DOC-02",
        filename: "invoice.pdf",
        required: true,
        offchainUrl: "/mock/invoice.pdf",
        hash: "9a12c25f8b3f11c1b9c32b7e0c2f5f10",
        integrity: "MATCHED"
      }
    ],
    flags: [],
    timeline: [
      { status: "SUBMITTED", at: "2025-08-02T08:25:00.000Z", actor: "PROVIDER" },
      { status: "VALIDATED", at: "2025-08-02T08:27:00.000Z", actor: "SYSTEM" },
      { status: "FAST_TRACK", at: "2025-08-02T08:30:00.000Z", actor: "PAYER" }
    ],
    events: [
      { type: "ClaimSubmitted", timestamp: "2025-08-02T08:25:00.000Z", actor: "PROVIDER" },
      { type: "ClaimDecisioned", timestamp: "2025-08-02T08:30:00.000Z", actor: "PAYER" }
    ]
  },
  {
    claimId: "CLM-2025-002",
    patientKey: "PT-BK7",
    providerId: "HanaCare-22",
    payerId: "HanwhaLife",
    amount: 1240000,
    submittedAt: "2025-08-02T09:12:00.000Z",
    status: "NEED_INFO",
    aiPrediction: { approve: 0.4, needInfo: 0.5, flag: 0.1 },
    docs: [
      {
        docId: "DOC-01",
        filename: "visit-note.pdf",
        required: true,
        offchainUrl: "/mock/visit-note.pdf",
        hash: "",
        integrity: "MATCHED"
      },
      {
        docId: "DOC-02",
        filename: "lab-result.pdf",
        required: true,
        offchainUrl: "/mock/lab-result.pdf",
        hash: "aa02c25f8b3f11c1b9c32b7e0c2f5f10",
        integrity: "MATCHED"
      }
    ],
    flags: [{ reason: "MISSING_DOC", note: "Missing visit note", createdAt: "2025-08-02T09:15:00.000Z" }],
    decision: { code: "REQUEST_INFO", at: "2025-08-02T09:16:00.000Z" },
    timeline: [
      { status: "SUBMITTED", at: "2025-08-02T09:12:00.000Z", actor: "PROVIDER" },
      { status: "NEED_INFO", at: "2025-08-02T09:15:00.000Z", actor: "PAYER" }
    ],
    events: [
      { type: "ClaimSubmitted", timestamp: "2025-08-02T09:12:00.000Z", actor: "PROVIDER" },
      { type: "ClaimDecisioned", timestamp: "2025-08-02T09:16:00.000Z", actor: "PAYER" }
    ]
  },
  {
    claimId: "CLM-2025-003",
    patientKey: "PT-JM3",
    providerId: "Orbit Clinic",
    payerId: "HanwhaLife",
    amount: 530000,
    submittedAt: "2025-08-01T17:42:00.000Z",
    status: "FLAGGED",
    aiPrediction: { approve: 0.25, needInfo: 0.15, flag: 0.6 },
    docs: [
      {
        docId: "DOC-01",
        filename: "receipt.pdf",
        required: true,
        offchainUrl: "/mock/receipt.pdf",
        hash: "9a12c25f8b3f11c1b9c32b7e0c2f5f10",
        integrity: "MATCHED"
      }
    ],
    flags: [{ reason: "DUPLICATE", note: "Duplicate receipt hash", createdAt: "2025-08-01T17:45:00.000Z" }],
    decision: { code: "ROUTE_REVIEW", at: "2025-08-01T17:46:00.000Z" },
    timeline: [
      { status: "SUBMITTED", at: "2025-08-01T17:42:00.000Z", actor: "PROVIDER" },
      { status: "FLAGGED", at: "2025-08-01T17:45:00.000Z", actor: "SYSTEM" }
    ],
    events: [
      { type: "ClaimSubmitted", timestamp: "2025-08-01T17:42:00.000Z", actor: "PROVIDER" },
      { type: "ClaimDecisioned", timestamp: "2025-08-01T17:46:00.000Z", actor: "PAYER" }
    ]
  },
  {
    claimId: "CLM-2025-004",
    patientKey: "PT-QP4",
    providerId: "Nova Health",
    payerId: "HanwhaLife",
    amount: 2100000,
    submittedAt: "2025-08-01T10:05:00.000Z",
    status: "PAID",
    aiPrediction: { approve: 0.9, needInfo: 0.06, flag: 0.04 },
    docs: [
      {
        docId: "DOC-01",
        filename: "discharge-summary.pdf",
        required: true,
        offchainUrl: "/mock/discharge.pdf",
        hash: "f3bc0a1988b42d39f2e8a4f5d2b1e1f9",
        integrity: "MATCHED"
      }
    ],
    flags: [],
    decision: { code: "APPROVE", at: "2025-08-01T10:15:00.000Z" },
    timeline: [
      { status: "SUBMITTED", at: "2025-08-01T10:05:00.000Z", actor: "PROVIDER" },
      { status: "VALIDATED", at: "2025-08-01T10:08:00.000Z", actor: "SYSTEM" },
      { status: "FAST_TRACK", at: "2025-08-01T10:12:00.000Z", actor: "PAYER" },
      { status: "PAID", at: "2025-08-01T10:15:00.000Z", actor: "PAYER" }
    ],
    events: [
      { type: "ClaimSubmitted", timestamp: "2025-08-01T10:05:00.000Z", actor: "PROVIDER" },
      { type: "ClaimDecisioned", timestamp: "2025-08-01T10:12:00.000Z", actor: "PAYER" },
      { type: "PaymentIssued", timestamp: "2025-08-01T10:15:00.000Z", actor: "PAYER" }
    ]
  },
  {
    claimId: "CLM-2025-005",
    patientKey: "PT-LE2",
    providerId: "Aurora Clinic",
    payerId: "HanwhaLife",
    amount: 420000,
    submittedAt: "2025-08-03T08:12:00.000Z",
    status: "SUBMITTED",
    aiPrediction: { approve: 0.7, needInfo: 0.2, flag: 0.1 },
    docs: [
      {
        docId: "DOC-01",
        filename: "invoice.pdf",
        required: true,
        offchainUrl: "/mock/invoice.pdf",
        hash: "67bc0a1988b42d39f2e8a4f5d2b1e1f9",
        integrity: "MATCHED"
      }
    ],
    flags: [],
    timeline: [{ status: "SUBMITTED", at: "2025-08-03T08:12:00.000Z", actor: "PROVIDER" }],
    events: [{ type: "ClaimSubmitted", timestamp: "2025-08-03T08:12:00.000Z", actor: "PROVIDER" }]
  },
  {
    claimId: "CLM-2025-006",
    patientKey: "PT-VA8",
    providerId: "Silverline",
    payerId: "HanwhaLife",
    amount: 980000,
    submittedAt: "2025-08-03T10:20:00.000Z",
    status: "RESUBMITTED",
    aiPrediction: { approve: 0.65, needInfo: 0.25, flag: 0.1 },
    docs: [
      {
        docId: "DOC-01",
        filename: "visit-note.pdf",
        required: true,
        offchainUrl: "/mock/visit-note.pdf",
        hash: "bcfc0a1988b42d39f2e8a4f5d2b1e1f9",
        integrity: "MATCHED"
      },
      {
        docId: "DOC-02",
        filename: "lab-result.pdf",
        required: true,
        offchainUrl: "/mock/lab-result.pdf",
        hash: "bd12c25f8b3f11c1b9c32b7e0c2f5f10",
        integrity: "MATCHED"
      }
    ],
    flags: [],
    timeline: [
      { status: "SUBMITTED", at: "2025-08-03T09:42:00.000Z", actor: "PROVIDER" },
      { status: "NEED_INFO", at: "2025-08-03T09:50:00.000Z", actor: "PAYER" },
      { status: "RESUBMITTED", at: "2025-08-03T10:20:00.000Z", actor: "PROVIDER" }
    ],
    events: [
      { type: "ClaimSubmitted", timestamp: "2025-08-03T09:42:00.000Z", actor: "PROVIDER" },
      { type: "ClaimDecisioned", timestamp: "2025-08-03T09:50:00.000Z", actor: "PAYER" }
    ]
  },
  {
    claimId: "CLM-2025-007",
    patientKey: "PT-RL5",
    providerId: "Nimbus Medical",
    payerId: "HanwhaLife",
    amount: 740000,
    submittedAt: "2025-08-03T11:05:00.000Z",
    status: "SUBMITTED",
    aiPrediction: { approve: 0.78, needInfo: 0.17, flag: 0.05 },
    docs: [
      {
        docId: "DOC-01",
        filename: "invoice.pdf",
        required: true,
        offchainUrl: "/mock/invoice.pdf",
        hash: "d8fc0a1988b42d39f2e8a4f5d2b1e1f9",
        integrity: "MATCHED"
      }
    ],
    flags: [],
    timeline: [{ status: "SUBMITTED", at: "2025-08-03T11:05:00.000Z", actor: "PROVIDER" }],
    events: [{ type: "ClaimSubmitted", timestamp: "2025-08-03T11:05:00.000Z", actor: "PROVIDER" }]
  },
  {
    claimId: "CLM-2025-008",
    patientKey: "PT-WD1",
    providerId: "Bluepine",
    payerId: "HanwhaLife",
    amount: 310000,
    submittedAt: "2025-08-03T12:40:00.000Z",
    status: "FLAGGED",
    aiPrediction: { approve: 0.2, needInfo: 0.3, flag: 0.5 },
    docs: [
      {
        docId: "DOC-01",
        filename: "invoice.pdf",
        required: true,
        offchainUrl: "/mock/invoice.pdf",
        hash: "e8fc0a1988b42d39f2e8a4f5d2b1e1f9",
        integrity: "MISMATCHED"
      }
    ],
    flags: [{ reason: "TAMPERED", note: "Hash mismatch on resubmission", createdAt: "2025-08-03T12:45:00.000Z" }],
    decision: { code: "ROUTE_REVIEW", at: "2025-08-03T12:46:00.000Z" },
    timeline: [
      { status: "SUBMITTED", at: "2025-08-03T12:40:00.000Z", actor: "PROVIDER" },
      { status: "FLAGGED", at: "2025-08-03T12:45:00.000Z", actor: "SYSTEM" }
    ],
    events: [
      { type: "ClaimSubmitted", timestamp: "2025-08-03T12:40:00.000Z", actor: "PROVIDER" },
      { type: "ClaimDecisioned", timestamp: "2025-08-03T12:46:00.000Z", actor: "PAYER" }
    ]
  }
];

let claims = seedClaims;

function addTimeline(claim: Claim, status: ClaimStatus, actor: "PROVIDER" | "PAYER" | "SYSTEM") {
  claim.timeline.push({ status, at: now(), actor });
}

function addEvent(claim: Claim, type: ClaimEvent["type"], actor: ClaimEvent["actor"]) {
  claim.events.push({ type, timestamp: now(), actor });
}

function findDuplicate(hash: string, excludeId?: string) {
  return claims.some((claim) =>
    claim.claimId !== excludeId && claim.docs.some((doc) => doc.hash && doc.hash === hash)
  );
}

export function listClaims() {
  return claims;
}

export function getClaim(id: string) {
  return claims.find((claim) => claim.claimId === id);
}

export function createClaim(input: {
  providerId: string;
  amount: number;
  docs: { filename: string; hash: string }[];
}) {
  const claimId = `CLM-${new Date().getFullYear()}-${String(claims.length + 1).padStart(3, "0")}`;
  const submittedAt = now();
  const docs: EvidenceDoc[] = input.docs.map((doc, index) => ({
    docId: `DOC-${index + 1}`,
    filename: doc.filename,
    required: true,
    offchainUrl: "/mock/uploaded",
    hash: doc.hash,
    integrity: "MATCHED"
  }));

  const flags: Claim["flags"] = [];
  docs.forEach((doc) => {
    if (findDuplicate(doc.hash)) {
      flags.push({ reason: "DUPLICATE", note: "Duplicate hash detected", createdAt: submittedAt });
    }
  });

  const status: ClaimStatus = flags.length > 0 ? "FLAGGED" : "SUBMITTED";
  const claim: Claim = {
    claimId,
    patientKey: `PT-${randomUUID().slice(0, 4).toUpperCase()}`,
    providerId: input.providerId,
    payerId: "HanwhaLife",
    amount: input.amount,
    submittedAt,
    status,
    aiPrediction: { approve: 0.72, needInfo: 0.18, flag: 0.1 },
    docs,
    flags,
    timeline: [{ status: "SUBMITTED", at: submittedAt, actor: "PROVIDER" }],
    events: [{ type: "ClaimSubmitted", timestamp: submittedAt, actor: "PROVIDER" }]
  };

  if (status === "FLAGGED") {
    addTimeline(claim, "FLAGGED", "SYSTEM");
    claim.decision = { code: "ROUTE_REVIEW", at: now() };
    addEvent(claim, "ClaimDecisioned", "PAYER");
  }

  claims = [claim, ...claims];
  return claim;
}

export function applyNextAction(id: string) {
  const claim = getClaim(id);
  if (!claim) return null;

  const missingRequired = claim.docs.some((doc) => doc.required && !doc.hash);
  if (claim.status === "SUBMITTED" || claim.status === "RESUBMITTED") {
    if (missingRequired) {
      claim.status = "NEED_INFO";
      claim.flags = claim.flags.filter((flag) => flag.reason !== "MISSING_DOC");
      claim.flags.push({ reason: "MISSING_DOC", note: "Missing required documents", createdAt: now() });
      claim.decision = { code: "REQUEST_INFO", at: now() };
      addTimeline(claim, "NEED_INFO", "PAYER");
      addEvent(claim, "ClaimDecisioned", "PAYER");
      return claim;
    }

    if (claim.flags.length > 0) {
      claim.status = "FLAGGED";
      claim.decision = { code: "ROUTE_REVIEW", at: now() };
      addTimeline(claim, "FLAGGED", "SYSTEM");
      addEvent(claim, "ClaimDecisioned", "PAYER");
      return claim;
    }

    claim.status = "FAST_TRACK";
    claim.decision = { code: "APPROVE", at: now() };
    addTimeline(claim, "FAST_TRACK", "PAYER");
    addEvent(claim, "ClaimDecisioned", "PAYER");
    return claim;
  }

  if (claim.status === "FAST_TRACK") {
    claim.status = "PAID";
    addTimeline(claim, "PAID", "PAYER");
    addEvent(claim, "PaymentIssued", "PAYER");
    return claim;
  }

  if (claim.status === "NEED_INFO") {
    claim.decision = { code: "REQUEST_INFO", at: now() };
    addEvent(claim, "ClaimDecisioned", "PAYER");
    return claim;
  }

  if (claim.status === "FLAGGED") {
    claim.decision = { code: "ROUTE_REVIEW", at: now() };
    addEvent(claim, "ClaimDecisioned", "PAYER");
    return claim;
  }

  return claim;
}

export function resubmitClaim(id: string, docs: { docId: string; filename: string; hash: string }[]) {
  const claim = getClaim(id);
  if (!claim) return null;

  docs.forEach((incoming) => {
    const existing = claim.docs.find((doc) => doc.docId === incoming.docId);
    if (existing) {
      if (existing.hash && existing.hash !== incoming.hash) {
        existing.integrity = "MISMATCHED";
        claim.flags.push({
          reason: "TAMPERED",
          note: `Hash mismatch for ${existing.filename}`,
          createdAt: now()
        });
      } else {
        existing.hash = incoming.hash;
        existing.integrity = "MATCHED";
      }
    }
  });

  claim.status = claim.flags.length > 0 ? "FLAGGED" : "RESUBMITTED";
  addTimeline(claim, claim.status, claim.status === "FLAGGED" ? "SYSTEM" : "PROVIDER");
  return claim;
}

export function simulateDuplicate() {
  const target = claims.find((claim) => claim.status === "SUBMITTED" || claim.status === "RESUBMITTED");
  if (!target) return null;
  const duplicateSource = claims.find((claim) => claim.claimId !== target.claimId && claim.docs[0]?.hash);
  if (!duplicateSource) return null;

  target.docs[0].hash = duplicateSource.docs[0].hash;
  target.flags.push({ reason: "DUPLICATE", note: "Duplicate hash detected", createdAt: now() });
  target.status = "FLAGGED";
  addTimeline(target, "FLAGGED", "SYSTEM");
  addEvent(target, "ClaimDecisioned", "PAYER");
  return target;
}

export function simulateTamper() {
  const target = claims.find((claim) => claim.status === "SUBMITTED" || claim.status === "RESUBMITTED");
  if (!target) return null;

  const doc = target.docs[0];
  if (!doc) return null;
  doc.hash = `${doc.hash}tamper`;
  doc.integrity = "MISMATCHED";
  target.flags.push({ reason: "TAMPERED", note: "Hash mismatch on resubmission", createdAt: now() });
  target.status = "FLAGGED";
  addTimeline(target, "FLAGGED", "SYSTEM");
  addEvent(target, "ClaimDecisioned", "PAYER");
  return target;
}
