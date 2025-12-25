export type Lang = "en" | "ko";

export const translations = {
  en: {
    home_tagline: "ClaimsOps Gateway",
    home_title: "Evidence-first claims operations",
    home_subtitle:
      "A focused demo of fast-track approvals, anomaly routing, and a neutral integrity layer between providers and payers.",
    home_open_payer: "Open Payer Dashboard",
    home_submit_provider: "Submit Provider Claim",
    home_attack_demo: "Run Attack Demo",
    payer_tagline: "ClaimsOps Gateway",
    payer_title: "Payer Command Center",
    payer_provider_portal: "Provider Portal",
    payer_kpi_auto_label: "Auto-Approval Rate",
    payer_kpi_auto_delta: "+12% vs last month",
    payer_kpi_auto_period: "Last 7 days",
    payer_kpi_tat_label: "Avg TAT",
    payer_kpi_tat_delta: "-0.6 days",
    payer_kpi_tat_period: "This month",
    payer_kpi_cycle_label: "Cycle Count",
    payer_kpi_cycle_delta: "-1.2 cycles",
    payer_kpi_cycle_period: "Demo scenario",
    payer_claim_queues_title: "Claim queues",
    payer_claim_queues_desc: "Fast-track normal claims, review only anomalies.",
    tab_auto: "Auto-Approve",
    tab_need: "Need Info",
    tab_flagged: "Flagged",
    table_claim_id: "Claim ID",
    table_provider: "Provider",
    table_amount: "Amount",
    table_status: "Status",
    table_flags: "Flags",
    table_updated: "Updated",
    claim_back_dashboard: "Back to dashboard",
    claim_provider_amount: "Provider {provider} · Amount {amount} KRW",
    timeline_title: "Timeline",
    evidence_status_title: "Evidence status",
    evidence_status_subtitle: "Integrity signals updated in real time",
    doc_missing: "Missing",
    doc_tampered: "Tampered",
    doc_verified: "Verified",
    doc_awaiting: "Awaiting provider upload",
    doc_offchain_note: "Stored off-chain with proof on-chain",
    decision_panel_title: "Decision panel",
    decision_panel_next: "Next action",
    decision_panel_subtitle: "Run the next action based on integrity, policy rules, and evidence status.",
    decision_secondary: "Request second review",
    decision_hint: "Auto-routing: normal claims go fast-track, anomalies go to flagged review.",
    action_submitted: "Run Integrity Check",
    action_resubmitted: "Re-validate Evidence",
    action_need_info: "Send Request",
    action_fast_track: "Approve & Pay",
    action_flagged: "Route to Review",
    action_settled: "Settled",
    action_validated: "Approve & Pay",
    evidence_button: "View Integrity Proof",
    evidence_drawer_title: "Evidence Drawer",
    evidence_close: "Close",
    evidence_hash_matched: "Hash matched",
    evidence_mismatch: "Mismatch detected",
    evidence_offchain: "Off-chain document, on-chain proof only",
    evidence_event_log: "Event log",
    evidence_hashes: "Document hashes",
    evidence_copy: "Copy",
    provider_tagline: "Provider Portal",
    provider_new_title: "Submit a new claim",
    provider_payer_dashboard: "Payer Dashboard",
    provider_label_id: "Provider ID",
    provider_label_amount: "Claim Amount (KRW)",
    provider_drop_title: "Drag & drop claim files",
    provider_drop_desc: "PDF or image uploads only. Evidence is hashed locally.",
    provider_drop_browse: "Click to browse files",
    provider_evidence_preview: "Evidence preview",
    provider_no_files: "No files attached yet.",
    provider_sample_clean: "Load sample (clean)",
    provider_sample_duplicate: "Load sample (duplicate)",
    provider_submit: "Submit Claim",
    provider_submitting: "Submitting...",
    provider_success: "Claim submitted successfully.",
    provider_claim_id: "Claim ID:",
    provider_fingerprint: "Evidence fingerprint:",
    provider_back: "Back to submissions",
    provider_claim_status: "Status updates and missing documents",
    missing_docs_title: "Missing documents",
    missing_docs_subtitle: "Provide required files",
    missing_docs_all: "All required documents have been uploaded.",
    missing_docs_doc_id: "Doc ID:",
    missing_docs_awaiting: "Awaiting hash",
    missing_docs_ready: "Ready:",
    missing_docs_resubmit: "Resubmit claim",
    missing_docs_uploading: "Uploading...",
    missing_docs_fingerprint: "Evidence fingerprints update instantly:",
    demo_tagline: "Demo Lab",
    demo_title: "Attack scenarios",
    demo_back: "Back to dashboard",
    attack_title: "Attack simulator",
    attack_desc:
      "Trigger duplicate or tamper events to move claims into the Flagged queue automatically.",
    attack_duplicate: "Simulate Duplicate",
    attack_tamper: "Simulate Tamper",
    attack_type_duplicate: "duplicate",
    attack_type_tamper: "tamper",
    attack_running: "Running...",
    attack_none: "No eligible claim found",
    attack_applied: "{type} applied to {claimId}",
    event_claim_submitted: "ClaimSubmitted",
    event_claim_decisioned: "ClaimDecisioned",
    event_payment_issued: "PaymentIssued"
  },
  ko: {
    home_tagline: "ClaimsOps Gateway",
    home_title: "증거 기반 클레임 운영",
    home_subtitle:
      "정상건은 빠르게 승인하고, 이상건은 라우팅하며, 병원-보험사 사이의 중립 무결성 레이어를 보여주는 데모입니다.",
    home_open_payer: "보험사 대시보드 열기",
    home_submit_provider: "병원 청구 제출",
    home_attack_demo: "공격 시나리오 실행",
    payer_tagline: "ClaimsOps Gateway",
    payer_title: "보험사 운영 센터",
    payer_provider_portal: "병원 포털",
    payer_kpi_auto_label: "자동 승인 비율",
    payer_kpi_auto_delta: "전월 대비 +12%",
    payer_kpi_auto_period: "지난 7일",
    payer_kpi_tat_label: "평균 처리 시간",
    payer_kpi_tat_delta: "0.6일 단축",
    payer_kpi_tat_period: "이번 달",
    payer_kpi_cycle_label: "왕복 횟수",
    payer_kpi_cycle_delta: "1.2회 감소",
    payer_kpi_cycle_period: "데모 시나리오",
    payer_claim_queues_title: "클레임 큐",
    payer_claim_queues_desc: "정상건은 패스트트랙, 이상건만 집중 심사합니다.",
    tab_auto: "자동 승인",
    tab_need: "추가 서류",
    tab_flagged: "플래그",
    table_claim_id: "클레임 ID",
    table_provider: "병원",
    table_amount: "금액",
    table_status: "상태",
    table_flags: "플래그",
    table_updated: "업데이트",
    claim_back_dashboard: "대시보드로",
    claim_provider_amount: "병원 {provider} · 금액 {amount} KRW",
    timeline_title: "타임라인",
    evidence_status_title: "증거 상태",
    evidence_status_subtitle: "무결성 신호가 실시간으로 업데이트됩니다",
    doc_missing: "누락",
    doc_tampered: "변조",
    doc_verified: "검증됨",
    doc_awaiting: "병원 업로드 대기",
    doc_offchain_note: "오프체인 저장, 온체인 증명",
    decision_panel_title: "심사 패널",
    decision_panel_next: "다음 액션",
    decision_panel_subtitle: "무결성, 정책 룰, 증거 상태에 따라 다음 액션을 실행합니다.",
    decision_secondary: "2차 검토 요청",
    decision_hint: "정상건은 패스트트랙, 이상건은 플래그 검토로 자동 라우팅됩니다.",
    action_submitted: "무결성 검사 실행",
    action_resubmitted: "증거 재검증",
    action_need_info: "서류 요청",
    action_fast_track: "승인 및 지급",
    action_flagged: "심사 라우팅",
    action_settled: "정산 완료",
    action_validated: "승인 및 지급",
    evidence_button: "무결성 증명 보기",
    evidence_drawer_title: "증거 드로어",
    evidence_close: "닫기",
    evidence_hash_matched: "해시 일치",
    evidence_mismatch: "불일치 감지",
    evidence_offchain: "원문은 오프체인, 증명만 온체인",
    evidence_event_log: "이벤트 로그",
    evidence_hashes: "문서 해시",
    evidence_copy: "복사",
    provider_tagline: "병원 포털",
    provider_new_title: "신규 청구 제출",
    provider_payer_dashboard: "보험사 대시보드",
    provider_label_id: "병원 ID",
    provider_label_amount: "청구 금액 (KRW)",
    provider_drop_title: "클레임 파일 드래그 & 드롭",
    provider_drop_desc: "PDF 또는 이미지 업로드. 증거는 로컬에서 해시됩니다.",
    provider_drop_browse: "파일 선택",
    provider_evidence_preview: "증거 미리보기",
    provider_no_files: "첨부된 파일이 없습니다.",
    provider_sample_clean: "샘플 업로드(정상)",
    provider_sample_duplicate: "샘플 업로드(중복)",
    provider_submit: "클레임 제출",
    provider_submitting: "제출 중...",
    provider_success: "클레임이 제출되었습니다.",
    provider_claim_id: "클레임 ID:",
    provider_fingerprint: "증거 지문:",
    provider_back: "제출 목록",
    provider_claim_status: "상태 및 누락 서류",
    missing_docs_title: "누락 서류",
    missing_docs_subtitle: "필수 서류를 업로드하세요",
    missing_docs_all: "모든 필수 서류가 업로드되었습니다.",
    missing_docs_doc_id: "문서 ID:",
    missing_docs_awaiting: "해시 대기",
    missing_docs_ready: "준비됨:",
    missing_docs_resubmit: "클레임 재제출",
    missing_docs_uploading: "업로드 중...",
    missing_docs_fingerprint: "증거 지문이 즉시 갱신됩니다:",
    demo_tagline: "데모 랩",
    demo_title: "공격 시나리오",
    demo_back: "대시보드로",
    attack_title: "공격 시뮬레이터",
    attack_desc: "중복/변조 이벤트를 발생시켜 클레임을 플래그 큐로 이동합니다.",
    attack_duplicate: "중복 시뮬레이션",
    attack_tamper: "변조 시뮬레이션",
    attack_type_duplicate: "중복",
    attack_type_tamper: "변조",
    attack_running: "실행 중...",
    attack_none: "대상 클레임이 없습니다",
    attack_applied: "{type} → {claimId} 적용됨",
    event_claim_submitted: "클레임 제출",
    event_claim_decisioned: "심사 결정",
    event_payment_issued: "지급 완료"
  }
} as const;

export type I18nKey = keyof typeof translations.en;

export function t(lang: Lang, key: I18nKey) {
  return translations[lang]?.[key] ?? translations.en[key];
}

export function formatFlagged(lang: Lang, count: number) {
  if (lang === "ko") return `플래그 ${count}건`;
  return `${count} flagged`;
}

export function statusLabel(lang: Lang, status: string) {
  const labels: Record<Lang, Record<string, string>> = {
    en: {
      SUBMITTED: "SUBMITTED",
      VALIDATED: "VALIDATED",
      NEED_INFO: "NEED INFO",
      RESUBMITTED: "RESUBMITTED",
      FAST_TRACK: "FAST-TRACK",
      FLAGGED: "FLAGGED",
      APPROVED: "APPROVED",
      PAID: "PAID"
    },
    ko: {
      SUBMITTED: "제출됨",
      VALIDATED: "검증됨",
      NEED_INFO: "추가 서류",
      RESUBMITTED: "재제출",
      FAST_TRACK: "패스트트랙",
      FLAGGED: "플래그",
      APPROVED: "승인",
      PAID: "지급 완료"
    }
  };

  return labels[lang]?.[status] ?? status;
}

export function actionLabel(lang: Lang, status: string) {
  if (status === "SUBMITTED") return t(lang, "action_submitted");
  if (status === "RESUBMITTED") return t(lang, "action_resubmitted");
  if (status === "NEED_INFO") return t(lang, "action_need_info");
  if (status === "FAST_TRACK") return t(lang, "action_fast_track");
  if (status === "FLAGGED") return t(lang, "action_flagged");
  if (status === "PAID" || status === "APPROVED") return t(lang, "action_settled");
  if (status === "VALIDATED") return t(lang, "action_validated");
  return t(lang, "decision_panel_next");
}

export function eventLabel(lang: Lang, eventType: string) {
  if (eventType === "ClaimSubmitted") return t(lang, "event_claim_submitted");
  if (eventType === "ClaimDecisioned") return t(lang, "event_claim_decisioned");
  if (eventType === "PaymentIssued") return t(lang, "event_payment_issued");
  return eventType;
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}
