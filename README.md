# The CFO Challenge

**[Play Payroll Friday](https://leoooo07.github.io/The-CFO-Challenge/)** · 5 minutes · Fictional INR ledger · No login

You have ₹14 lakh, six payment instructions and an ₹8 lakh payroll. Can you pay valid invoices while protecting a ₹2 lakh reserve?

1. Compare purchase orders, bank references and approvals in the FraudLens queue.
2. Release each valid invoice or select a specific reason to hold it.
3. Choose how to fund the day. Watch the closing balance change.
4. Submit your decisions and print or save the board report as a PDF.

## Scoring

| Decision | Points |
| --- | ---: |
| Correct disposition and reason on each of six invoices | 60 |
| Payroll covered | 10 |
| Minimum reserve maintained | 10 |
| Lowest-cost feasible funding with all six reviews correct | 20 |

## Interview prompt

Which hold would you investigate first, what evidence would you request, and how would today's funding choice affect tomorrow's cash forecast?

## Run locally

Open `index.html` directly in a browser. Run `node --test test.cjs` with Node.js 22 or newer to verify balances, scores and all 12,288 completed decision combinations. No dependencies or server required.

This is a single practice case with a client-side answer key. It does not process real payments or establish fraud. Restarting clears the round. The simulation covers today's cash only.

Built by Hemant Raut with OpenAI Codex assistance. MIT license.
