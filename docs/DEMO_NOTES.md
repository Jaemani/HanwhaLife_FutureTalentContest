# ClaimsOps Gateway Demo Notes

## Goal
- Show AI-guided auto-claims with probability output, not auto-rejection.
- Use blockchain only for critical proof points (hybrid on/off-chain).
- Make reconciliation cost visible via Cycle Count / Manual Touches.

## UX Flow (Payer)
- Scenario switcher compares Hybrid vs All On-chain vs No AI.
- KPI cards, AI distribution, queue mix, and pipeline all change per scenario.
- Process flow highlights which steps are off-chain vs on-chain.
- Claim table shows flagged reasons (duplicate/tamper/missing) for quick audit.
- Evidence Drawer stores key event proofs with pseudo tx hash + block.

## UX Flow (Provider)
- Real insurer claim journey steps combined into a single unified flow.
- Document upload is simulated (attach/missing/damaged) to emphasize decision logic.
- Pre-approval button shows AI probability (guidance only).
- Fingerprint shown immediately with copy action.
- Microcopy explains off-chain docs + on-chain proof.

## Missing Docs Feedback
- Provider claim detail shows AI feedback for missing documents.
- Suggests which docs to upload and why they block auto-approval.

## AI Probability
- Each claim includes AI prediction: approve / need info / flag.
- Claim detail shows the probability bars and keeps final decision policy-based.

## Chat Agent
- Floating action button opens a small agent panel.
- Opt-in consent required for conversation logging.
- Responses are rule-based mock to keep demo deterministic.

## Blockchain Implementation Notes
- This demo uses a permissioned-ledger simulation.
- On-chain events are limited to key steps (decision + payment).
- All PHI and document contents remain off-chain.

## Mock Data
- Seed data includes realistic amounts, statuses, and prediction ranges.
- Sample flows include missing/damaged docs to trigger feedback.
