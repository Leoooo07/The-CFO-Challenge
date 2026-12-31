# The CFO Challenge

**Two finance cases you play in a browser.** Decide which payments to release before payroll, or trace ₹12 lakh of differences through a June close. Your report shows the score and a worked explanation.

**[Investigate The Missing ₹12 Lakh](https://hemantlabs.github.io/The-CFO-Challenge/investigation.html)** · [Play Payroll Friday](https://hemantlabs.github.io/The-CFO-Challenge/)

[![Checks](https://github.com/hemantlabs/The-CFO-Challenge/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/hemantlabs/The-CFO-Challenge/actions/workflows/check.yml)

[![Case desk for The Missing ₹12 Lakh, with exposure by area and the first investigation files](preview.png)](https://hemantlabs.github.io/The-CFO-Challenge/investigation.html)

## 01 · Payroll Friday

**[Play Payroll Friday](https://hemantlabs.github.io/The-CFO-Challenge/)** · 5 minutes · Fictional INR ledger · No login

You have ₹14 lakh, six payment instructions and an ₹8 lakh payroll. Can you pay valid invoices while protecting a ₹2 lakh reserve?

1. Compare purchase orders, bank references and approvals in the FraudLens queue.
2. Release each valid invoice or select a specific reason to hold it.
3. Choose how to fund the day. Watch the closing balance change.
4. Submit your decisions and print or save the board report as a PDF.

### Scoring

| Decision | Points |
| --- | ---: |
| Correct disposition and reason on each of six invoices | 60 |
| Payroll covered | 10 |
| Minimum reserve maintained | 10 |
| Lowest-cost feasible funding with all six reviews correct | 20 |

### Stress-test your board decision

Finish [Payroll Friday](https://hemantlabs.github.io/The-CFO-Challenge/) and move the unexpected expense slider in the board report. Your six decisions stay fixed as the report compares cash and reserve headroom for all three funding plans. Try ₹96,000 and ₹97,000 with the correct releases. Which funding option still protects payroll and the reserve?

**Interview prompt** · Which hold would you investigate first, what evidence would you request, and how would today's funding choice affect tomorrow's cash forecast?

## 02 · The Missing ₹12 Lakh

**[Investigate the June close](https://hemantlabs.github.io/The-CFO-Challenge/investigation.html)** · 6 files · 12 documents · 3 difficulty levels

Trace a gross discrepancy across bank payments, vendor onboarding, sales, expenses, gateway settlements and GST invoices. Select a bar to inspect the records. Read the desk messages, flag the disputed references and choose an action for each. Review the amounts by action before submitting a printable board report.

| Mode | Evidence available |
| --- | --- |
| Analyst | Target amounts, calculation clues and inline messages |
| Manager | Source records and inline messages |
| CFO | Consult the inbox separately before filing each finding |

Earn 5 points each for the reference, absolute difference and response in each file. A fully correct reconciliation adds 10 points. Matching the total alone cannot establish a loss.

**Interview prompt** · Which amounts should the board treat as cash at risk, which affect future collections and which have yet to leave the bank?

## Practice a board meeting

Both cases save completed decisions, your optional recommendation and up to 420 characters of board notes locally in the same browser. Draft fields in an unfiled investigation are temporary. If storage is unavailable, keep the tab open. Use fictional details only. Restart clears that case’s answers and note.

Before submitting, explain the risk and the action you recommend. The report shows your response, a worked explanation and a skill breakdown. Board practice is separate from the numeric score. Free text is ungraded. Print the report before retrying missed investigation files, as retry replaces the original report.

## Run locally

Keep both HTML files together. Open `investigation.html` or `index.html` directly in a browser. Run `node --test test.cjs` with Node.js 22 or newer to verify balances, scores and all 12,288 completed decision combinations. No dependencies or server required.

Both cases are fictional simulations with client-side answer keys. They do not process real payments or establish fraud. Restarting clears the round. The simulation covers today's cash only.

[All tools and cases](https://hemantlabs.github.io/hemantlabs/) · [GitHub profile](https://github.com/hemantlabs)

Built by Hemant Raut with OpenAI Codex assistance. MIT license.


For optional browser tests, serve this directory with `python -m http.server 8000 --bind 127.0.0.1` and run `python browser_test.py` in a second terminal with Python Playwright and Chromium installed.
