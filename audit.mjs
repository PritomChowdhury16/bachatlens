// Totals and flags are computed here, never by the LLM.
const SUBS = /netflix|spotify|prime|hotstar|youtube|subscription|premium|autopay|membership/i;
const norm = (s) => String(s ?? "").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();

// day number; understands "03 Dec 2026" and DD/MM/YYYY
function day(s) {
  const m = String(s ?? "").match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
  const t = m ? Date.UTC(+m[3], m[2] - 1, +m[1]) : Date.parse(`${s} UTC`);
  return s && Number.isFinite(t) ? Math.floor(t / 86400000) : null;
}

export function audit(rows = []) {
  const items = rows
    .map((r, i) => ({ line: i + 1, date: r.date || null, description: r.description || "", amount: Number(r.amount) }))
    .filter((r) => r.description && r.amount > 0);
  const groups = new Map();
  for (const r of items) {
    const key = `${norm(r.description)}|${r.amount}`;
    groups.set(key, [...(groups.get(key) ?? []), r]);
  }
  const flags = [];
  for (const g of groups.values()) {
    // same name + amount, each within 48 hours of the previous one
    const sorted = [...g].sort((x, y) => (day(x.date) ?? 0) - (day(y.date) ?? 0));
    let cluster = [sorted[0]];
    const close = () => {
      if (cluster.length > 1) flags.push({ type: "Duplicate hote pare", extra: cluster[0].amount * (cluster.length - 1), proof: cluster });
    };
    for (const r of sorted.slice(1)) {
      const prev = cluster.at(-1), a = day(prev.date), b = day(r.date);
      if (a === null || b === null ? prev.date === r.date : b - a <= 2) cluster.push(r);
      else { close(); cluster = [r]; }
    }
    close();
    if (SUBS.test(g[0].description)) flags.push({ type: "Subscription", extra: null, proof: g });
  }
  const total = items.reduce((s, r) => s + Math.round(r.amount * 100), 0) / 100;
  return { items, total, flags };
}
