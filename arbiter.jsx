import React, { useState, useEffect } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
`;

const THEME_CSS = `
:root{
  --ink: ${C.ink};
  --ink-2: ${C.ink2};
  --panel: ${C.panel};
  --panel-strong: ${C.panelStrong};
  --panel-alt: ${C.panelAlt};
  --hair: ${C.hair};
  --text: ${C.text};
  --sub: ${C.sub};
  --primary: ${C.primary};
  --secondary: ${C.secondary};
  --accent: ${C.accent};
  --risk: ${C.risk};
  --verified: ${C.verified};
  --shadow: ${C.shadow};
}

* { box-sizing: border-box; }

body {
  background: radial-gradient(circle at top left, #22376d 0%, #0a1324 28%, #070d18 100%);
  margin: 0;
  padding: 28px 20px;
  font-family: Inter, system-ui, Arial, sans-serif;
  color: var(--text);
}

.arbiter {
  position: relative;
  background: linear-gradient(135deg, rgba(18, 31, 61, 0.96), rgba(7, 13, 24, 0.96));
  color: var(--text);
  font-family: 'Inter', sans-serif;
  padding: 32px 28px 26px;
  border-radius: 24px;
  max-width: 1100px;
  margin: 0 auto;
  border: 1px solid rgba(148,163,184,0.15);
  box-shadow: 0 30px 70px rgba(8,15,28,0.7);
}

.arbiter-loading {
  background: linear-gradient(135deg, #111d35, #090f1b);
  color: var(--sub);
  padding: 40px;
  border-radius: 18px;
  text-align: center;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 13px;
  border: 1px solid rgba(148,163,184,0.16);
}

.case-list { display: flex; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }

.case-btn {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 12px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid var(--hair);
  background: rgba(15,23,42,0.45);
  color: var(--sub);
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.case-btn:hover { transform: translateY(-1px); border-color: rgba(124,108,255,0.9); }
.case-btn[aria-pressed='true'] { border-color: rgba(124,108,255,0.9); background: linear-gradient(135deg, rgba(124,108,255,0.22), rgba(45,212,191,0.12)); color: #e9e5ff; box-shadow: 0 0 0 1px rgba(124,108,255,0.18); }
.case-btn:focus { outline: 2px solid rgba(124,108,255,0.34); outline-offset: 2px; }

.btn { padding: 10px 18px; border-radius: 12px; border: none; background: rgba(15,23,42,0.7); color: var(--text); cursor: pointer; font-family: 'Space Grotesk', sans-serif; font-weight: 600; transition: transform 0.2s ease, box-shadow 0.2s ease; }
.btn:hover:not([disabled]) { transform: translateY(-1px); box-shadow: 0 12px 24px rgba(124,108,255,0.2); }
.btn.primary { background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; box-shadow: 0 14px 28px rgba(124,108,255,0.35); }
.btn[disabled] { opacity: 0.6; cursor: default; }

.grid { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 20px; }
@media (max-width:720px){ .grid{grid-template-columns:1fr}. .case-list{overflow:auto;padding-bottom:8px}. .arbiter{padding:24px 18px} }
.case-panel,.ruling-panel { background: linear-gradient(180deg, rgba(17,25,39,0.92), rgba(14,22,33,0.96)); border: 1px solid var(--hair); border-radius: 18px; padding: 24px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.03); }
.seal { width:104px; height:104px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto; flex-shrink:0; }
.trust-bar { height: 6px; background: rgba(148,163,184,0.15); border-radius: 999px; margin-top: 8px; overflow: hidden; }
.ledger-row { display:flex; justify-content:space-between; align-items:center; padding:11px 16px; border-top:1px solid var(--hair); font-family:'IBM Plex Mono',monospace; font-size:12px; background: rgba(15,23,42,0.44); }
.ledger-row:nth-child(odd) { background: rgba(20,38,67,0.5); }
.ruling-area{margin-top:20px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
`;

const C = {
  ink: "#081120",
  ink2: "#0f172a",
  panel: "rgba(15, 23, 42, 0.82)",
  panelStrong: "#101b2d",
  panelAlt: "#142643",
  hair: "rgba(148, 163, 184, 0.22)",
  text: "#edf4ff",
  sub: "#b3c3dc",
  primary: "#7c6cff",
  secondary: "#2dd4bf",
  accent: "#fbbf24",
  risk: "#fb7185",
  verified: "#34d399",
  shadow: "rgba(12, 20, 35, 0.45)",
};

const PRESET_CASES = [
  {
    id: "preset-a",
    label: "API tier mismatch",
    agent: "seller-agent-0417",
    product: "Cloud inference plan — 500K tokens/mo",
    buyerConstraints: "Price ceiling: $240/mo\nMust include: 99.9% uptime SLA\nMust include: dedicated GPU tier",
    sellerFulfillment: "Charged: $240/mo\nDelivered: 99.9% uptime SLA\nDelivered: shared GPU tier (not dedicated)",
  },
  {
    id: "preset-b",
    label: "Quantity shortfall",
    agent: "seller-agent-0203",
    product: "Bulk API keys — 200 seats, annual",
    buyerConstraints: "Price ceiling: $18,000/yr\nQuantity: 200 seats\nMust include: SSO provisioning",
    sellerFulfillment: "Charged: $17,940/yr\nDelivered: 200 seats\nDelivered: SSO provisioning included",
  },
  {
    id: "preset-c",
    label: "Clean fulfillment",
    agent: "seller-agent-0417",
    product: "Managed database — 4 vCPU / 16GB",
    buyerConstraints: "Price ceiling: $310/mo\nSpec: 4 vCPU / 16GB RAM\nRegion: us-east",
    sellerFulfillment: "Charged: $298/mo\nDelivered: 4 vCPU / 16GB RAM\nDelivered: us-east region",
  },
];

const DEFAULT_TRUST = { "seller-agent-0417": 78, "seller-agent-0203": 61 };
const DEFAULT_LEDGER = [
  { id: "TXN-8841", agent: "seller-agent-0417", verdict: "released", delta: 2 },
  { id: "TXN-8839", agent: "seller-agent-0203", verdict: "full_refund", delta: -6 },
  { id: "TXN-8836", agent: "seller-agent-0417", verdict: "released", delta: 2 },
];

function Seal({ state }) {
  const color = state === "released" ? C.verified : state === "loading" || state === "idle" ? C.brassDim : C.risk;
  const label =
    state === "released" ? "RELEASED" : state === "loading" ? "REVIEWING" : state === "idle" ? "PENDING" : "DISPUTED";
  return (
    <div
      className="seal"
      style={{
        width: 104,
        height: 104,
        borderRadius: "50%",
        border: `2px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto",
        transform: state === "idle" || state === "loading" ? "rotate(0deg)" : "rotate(-6deg)",
        transition: "transform 0.4s ease, border-color 0.4s ease",
        boxShadow: state === "idle" ? "none" : `0 0 0 3px ${color}22`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: "50%",
          border: `1px solid ${color}88`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 10.5,
            letterSpacing: "0.1em",
            color,
            textAlign: "center",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function field(label) {
  return (
    <div style={{ fontSize: 11, letterSpacing: "0.1em", color: C.brass, marginBottom: 8 }}>{label}</div>
  );
}

export default function Arbiter() {
  const [ready, setReady] = useState(false);
  const [cases, setCases] = useState(PRESET_CASES);
  const [caseId, setCaseId] = useState("preset-a");
  const [status, setStatus] = useState("idle"); // idle | loading | released | partial_refund | full_refund
  const [ruling, setRuling] = useState(null);
  const [ledger, setLedger] = useState(DEFAULT_LEDGER);
  const [trust, setTrust] = useState(DEFAULT_TRUST);
  const [showBuilder, setShowBuilder] = useState(false);
  const [draft, setDraft] = useState({ label: "", agent: "", product: "", buyerConstraints: "", sellerFulfillment: "" });
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("arbiter-state");
        if (res && res.value) {
          const parsed = JSON.parse(res.value);
          if (parsed.ledger) setLedger(parsed.ledger);
          if (parsed.trust) setTrust(parsed.trust);
          if (parsed.customCases) setCases([...PRESET_CASES, ...parsed.customCases]);
        }
      } catch (e) {
        // no saved state yet — defaults stand
      }
      setReady(true);
    })();
  }, []);

  async function persist(nextLedger, nextTrust, nextCases) {
    try {
      const customCases = nextCases.filter((c) => !c.id.startsWith("preset-"));
      const result = await window.storage.set(
        "arbiter-state",
        JSON.stringify({ ledger: nextLedger, trust: nextTrust, customCases })
      );
      setSaveError(!result);
    } catch (e) {
      setSaveError(true);
    }
  }

  const current = cases.find((c) => c.id === caseId) || cases[0];

  async function runArbitration() {
    setStatus("loading");
    setRuling(null);

    const system = `You are Arbiter, an automated arbitration referee for agent-to-agent commerce.
You compare a buyer-agent's original purchase constraints against a seller-agent's actual fulfillment.
Respond ONLY with raw JSON, no markdown fences, no preamble, matching exactly this shape:
{"verdict":"release"|"partial_refund"|"full_refund","confidence":0-100,"discrepancies":["short phrase", ...],"reasoning":"2-3 sentences, plain, decisive, written for a transaction log"}`;

    const userMsg = `PRODUCT: ${current.product}

BUYER-AGENT CONSTRAINTS:
${current.buyerConstraints
  .split("\n")
  .filter(Boolean)
  .map((c) => "- " + c)
  .join("\n")}

SELLER-AGENT FULFILLMENT RECORD:
${current.sellerFulfillment
  .split("\n")
  .filter(Boolean)
  .map((c) => "- " + c)
  .join("\n")}

Rule on this transaction.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system,
          messages: [{ role: "user", content: userMsg }],
        }),
      });
      const data = await response.json();
      const raw = (data.content || [])
        .map((b) => (b.type === "text" ? b.text : ""))
        .join("")
        .trim()
        .replace(/^```json/, "")
        .replace(/```$/, "")
        .trim();
      const parsed = JSON.parse(raw);
      setRuling(parsed);
      setStatus(parsed.verdict);

      const delta = parsed.verdict === "release" ? 2 : parsed.verdict === "partial_refund" ? -3 : -6;
      const agentId = current.agent;
      const nextTrust = { ...trust, [agentId]: Math.max(0, Math.min(100, (trust[agentId] ?? 70) + delta)) };
      const nextLedger = [
        {
          id: "TXN-" + Math.floor(8000 + Math.random() * 999),
          agent: agentId,
          verdict: parsed.verdict === "release" ? "released" : parsed.verdict,
          delta,
        },
        ...ledger,
      ].slice(0, 8);

      setTrust(nextTrust);
      setLedger(nextLedger);
      persist(nextLedger, nextTrust, cases);
    } catch (e) {
      setRuling({
        verdict: "error",
        confidence: 0,
        discrepancies: [],
        reasoning: "Arbitration call failed. Check network access and try again.",
      });
      setStatus("idle");
    }
  }

  function addCustomCase() {
    if (!draft.product.trim() || !draft.buyerConstraints.trim() || !draft.sellerFulfillment.trim()) return;
    const newCase = {
      id: "custom-" + Date.now(),
      label: draft.label.trim() || "Custom case",
      agent: draft.agent.trim() || "seller-agent-new",
      product: draft.product.trim(),
      buyerConstraints: draft.buyerConstraints.trim(),
      sellerFulfillment: draft.sellerFulfillment.trim(),
    };
    const nextCases = [...cases, newCase];
    setCases(nextCases);
    setCaseId(newCase.id);
    setStatus("idle");
    setRuling(null);
    setShowBuilder(false);
    setDraft({ label: "", agent: "", product: "", buyerConstraints: "", sellerFulfillment: "" });
    persist(ledger, trust, nextCases);
  }

  const inputStyle = {
    width: "100%",
    background: C.panel2,
    border: `1px solid ${C.hair}`,
    borderRadius: 6,
    color: C.text,
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 12.5,
    padding: "8px 10px",
    marginBottom: 10,
    boxSizing: "border-box",
  };

  if (!ready) {
    return (
      <div className="arbiter-loading">
        <style>{FONTS + THEME_CSS}</style>
        Loading case history…
      </div>
    );
  }

  return (
    <div style={{ background: C.ink, color: C.text }} className="arbiter">
      <style>{FONTS + THEME_CSS}</style>

      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: C.brass, marginBottom: 8 }}>
          AGENTIC COMMERCE · ARBITRATION LAYER
        </div>
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 38, margin: 0, letterSpacing: "-0.01em" }}>
          Arbiter
        </h1>
        <p style={{ color: C.sub, fontSize: 15, marginTop: 8, maxWidth: 600, lineHeight: 1.6 }}>
          Escrow and dispute resolution for autonomous buyer and seller agents. Every transaction is
          checked against the buyer-agent's original constraints before funds release. Case history and
          trust scores persist on this device.
        </p>
        {saveError && (
          <p style={{ color: C.risk, fontSize: 12, marginTop: 8 }}>
            Couldn't save the latest ruling — your local history may be out of date.
          </p>
        )}
      </div>

      <div className="case-list">
        {cases.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setCaseId(c.id);
              setStatus("idle");
              setRuling(null);
            }}
            className="case-btn"
            aria-pressed={caseId === c.id}
            style={{
              border: `1px solid ${caseId === c.id ? C.brass : C.hair}`,
              background: caseId === c.id ? C.brass + "1A" : "transparent",
              color: caseId === c.id ? C.brass : C.sub,
            }}
          >
            {c.label}
          </button>
        ))}
        <button onClick={() => setShowBuilder((s) => !s)} className="case-btn case-new" aria-pressed={showBuilder} style={{ border: `1px dashed ${C.hair}` }}>
          + New case
        </button>
      </div>

      {showBuilder && (
        <div className="case-panel" style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, marginBottom: 14 }}>
            Build a custom case
          </div>
          <input placeholder="Case label (e.g. Late delivery)" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} style={inputStyle} />
          <input placeholder="Seller agent id (e.g. seller-agent-1188)" value={draft.agent} onChange={(e) => setDraft({ ...draft, agent: e.target.value })} style={inputStyle} />
          <input placeholder="Product or service" value={draft.product} onChange={(e) => setDraft({ ...draft, product: e.target.value })} style={inputStyle} />
          <textarea placeholder={"Buyer-agent constraints, one per line"} value={draft.buyerConstraints} onChange={(e) => setDraft({ ...draft, buyerConstraints: e.target.value })} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
          <textarea placeholder={"Seller-agent fulfillment, one per line"} value={draft.sellerFulfillment} onChange={(e) => setDraft({ ...draft, sellerFulfillment: e.target.value })} rows={3} style={{ ...inputStyle, resize: "vertical", marginBottom: 4 }} />
          {(!draft.product.trim() || !draft.buyerConstraints.trim() || !draft.sellerFulfillment.trim()) && (
            <div style={{ color: C.risk, fontSize: 12, marginBottom: 10 }}>
              Fill in product, buyer constraints, and seller fulfillment first.
            </div>
          )}
          <button onClick={addCustomCase} className="btn primary" style={{ marginTop: 6 }}>
            Add case
          </button>
        </div>
      )}

      <div className="grid">
        <div className="case-panel">
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Case file</div>
          <div style={{ color: C.sub, fontSize: 13, marginBottom: 18 }}>{current.product}</div>

          <div style={{ marginBottom: 18 }}>
            {field("BUYER-AGENT INTENT")}
            {current.buyerConstraints.split("\n").filter(Boolean).map((c, i) => (
              <div key={i} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, padding: "6px 0", borderTop: i === 0 ? "none" : `1px solid ${C.hair}` }}>
                {c}
              </div>
            ))}
          </div>

          <div>
            {field("SELLER-AGENT FULFILLMENT")}
            {current.sellerFulfillment.split("\n").filter(Boolean).map((c, i) => (
              <div key={i} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, padding: "6px 0", borderTop: i === 0 ? "none" : `1px solid ${C.hair}` }}>
                {c}
              </div>
            ))}
          </div>

          <button onClick={runArbitration} disabled={status === "loading"} className="btn primary" aria-busy={status === "loading"} style={{ marginTop: 22, width: "100%" }}>
            {status === "loading" ? "Referee reviewing…" : "Run arbitration"}
          </button>
        </div>

        <div className="ruling-panel" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 18 }}>Ruling</div>

          <Seal state={status} />

          <div className="ruling-area" style={{ marginTop: 20, flex: 1 }} aria-live="polite">
            {ruling ? (
              <>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: C.sub, marginBottom: 10 }}>
                  Confidence: {ruling.confidence}%
                </div>
                {ruling.discrepancies && ruling.discrepancies.length > 0 && (
                  <div style={{ marginBottom: 10 }}>
                    {ruling.discrepancies.map((d, i) => (
                      <div key={i} style={{ fontSize: 12, color: C.risk, padding: "3px 0" }}>
                        · {d}
                      </div>
                    ))}
                  </div>
                )}
                <p style={{ fontSize: 13, color: C.text, lineHeight: 1.6 }}>{ruling.reasoning}</p>
              </>
            ) : (
              <p style={{ fontSize: 13, color: C.sub, textAlign: "center", marginTop: 20 }}>
                Run arbitration to compare intent against fulfillment.
              </p>
            )}
          </div>

          <div style={{ borderTop: `1px solid ${C.hair}`, marginTop: 16, paddingTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.sub }}>
              <span>{current.agent} trust score</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: C.text }}>{trust[current.agent] ?? 70}/100</span>
            </div>
            <div style={{ height: 4, background: C.hair, borderRadius: 2, marginTop: 6 }}>
              <div
                style={{
                  height: 4,
                  width: `${trust[current.agent] ?? 70}%`,
                  background: (trust[current.agent] ?? 70) > 60 ? C.verified : (trust[current.agent] ?? 70) > 30 ? C.brass : C.risk,
                  borderRadius: 2,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.1em", color: C.sub, marginBottom: 10 }}>RECENT SETTLEMENTS</div>
        <div style={{ border: `1px solid ${C.hair}`, borderRadius: 10, overflow: "hidden" }}>
          {ledger.map((row, i) => (
            <div key={row.id + i} className="ledger-row" style={{ borderTop: i === 0 ? "none" : undefined }}>
              <span style={{ color: C.sub }}>{row.id}</span>
              <span style={{ color: C.text }}>{row.agent}</span>
              <span style={{ color: row.verdict === "released" ? C.verified : row.verdict === "partial_refund" ? C.brass : C.risk }}>
                {row.verdict}
              </span>
              <span style={{ color: row.delta >= 0 ? C.verified : C.risk }}>
                {row.delta >= 0 ? "+" : ""}
                {row.delta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
