# Arbiter

Escrow and dispute resolution for autonomous buyer and seller agents.

## The problem

Agentic checkout protocols (AP2, agentic Stripe, Visa/Mastercard agent
rails) are solving *how payment happens* between AI agents. Almost none
of them solve *what happens when it goes wrong* — a seller-agent
misrepresents a spec, a buyer-agent's constraints get ignored, and at
agent scale there's no human customer-service team that can review every
micro-dispute.

Arbiter is a working prototype of the missing layer: an automated
referee that checks a completed transaction against the buyer-agent's
original intent, rules in seconds, and updates a portable trust score
for the seller-agent.

## What's in this prototype

- **Case file** — a buyer-agent's original purchase constraints next to
  a seller-agent's actual fulfillment record.
- **Live arbitration** — clicking "Run arbitration" sends both records to
  Claude, acting as the referee, which returns a real verdict (release,
  partial refund, full refund), a confidence score, flagged
  discrepancies, and a short reasoning note. This is not scripted logic
  — the model reasons over whatever case you give it.
- **Trust ledger** — every ruling nudges the relevant seller-agent's
  trust score up or down and logs a settlement row. State persists on
  device via key-value storage, so it survives a page reload.
- **Case builder** — add your own product, buyer constraints, and seller
  fulfillment to see how the referee rules on a new scenario.

## How the referee works

Each run sends a structured prompt to `claude-sonnet-4-6` with a system
prompt that fixes the referee's role and output shape (strict JSON:
verdict, confidence, discrepancies, reasoning). The app parses that JSON
and drives every visual element — the seal, the trust bar, the ledger
row — off the model's actual ruling, not a canned animation.

## Where this could go next

- **Two-sided trust** — score buyer-agents too, not just sellers, so a
  buyer that files bad-faith disputes also takes a hit.
- **Real escrow rail** — wire the ruling to an actual payment hold/release
  (e.g. Stripe agentic checkout) instead of a simulated ledger.
- **Portable reputation** — expose the trust score via an API so any
  merchant's agent-facing storefront can check it before a sale, the way
  a credit score gets checked before a loan.
- **Narrow vertical wedge** — launch against one high-volume, low-ambiguity
  category first (e.g. B2B SaaS/API procurement) where "did the delivered
  spec match the order" is easy to verify automatically, before going
  horizontal into physical goods.

## Files

- `arbiter.jsx` — the full interactive prototype (React)

Run demo (no build step)

1. Start a simple HTTP server from this folder (recommended so fonts load correctly):

```powershell
cd C:\Downloads\files
python -m http.server 8000
```

2. Open in your browser: http://localhost:8000/run_arbiter.html

To stop the server: focus the PowerShell window and press Ctrl+C.
