import { NextResponse, type NextRequest } from "next/server";
import { normalizeLead, validateLead, contactKind, type LeadInput } from "@/lib/lead";

/**
 * Recebe pedidos de orçamento.
 *
 * Canais de entrega (configure ao menos um no .env — veja .env.example):
 *  A) Resend:  RESEND_API_KEY + CONTACT_FROM_EMAIL + CONTACT_TO_EMAIL
 *  B) Webhook: CONTACT_WEBHOOK_URL (+ CONTACT_WEBHOOK_TOKEN opcional)
 *
 * Sem nenhum canal configurado, a rota responde 503 e o formulário informa
 * o visitante com honestidade — nada é "simulado".
 */

export const runtime = "nodejs";

/* ---------- Rate limit simples em memória (por instância) ---------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/* ---------- Canais ---------- */

async function sendWithResend(lead: LeadInput) {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) return null;

  const rows: [string, string][] = [
    ["Nome", lead.name],
    ["Empresa", lead.company || "—"],
    ["Contato", lead.contact],
    ["Serviço", lead.service],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;color:#171D2A;max-width:600px">
      <h2 style="margin:0 0 16px">Novo pedido de orçamento — site GCF Tech</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="background:#F5F7FA;width:120px"><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join("")}
      </table>
      <h3 style="margin:24px 0 8px">Descrição do projeto</h3>
      <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(lead.message)}</p>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL.split(",").map((e) => e.trim()),
      subject: `Orçamento: ${lead.service} — ${lead.name}`,
      html,
      ...(contactKind(lead.contact) === "email" ? { reply_to: lead.contact } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend respondeu ${res.status}`);
  return true;
}

async function sendToWebhook(lead: LeadInput) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return null;
  const token = process.env.CONTACT_WEBHOOK_TOKEN;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ source: "site-gcf-tech", createdAt: new Date().toISOString(), ...lead }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook respondeu ${res.status}`);
  return true;
}

/* ---------- Handler ---------- */

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 415 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 10_000) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots preenchem o campo oculto. Responde ok sem processar.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const lead = normalizeLead(body);
  const errors = validateLead(lead);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const results = await Promise.allSettled([sendWithResend(lead), sendToWebhook(lead)]);
  const configured = results.filter((r) => !(r.status === "fulfilled" && r.value === null));

  if (configured.length === 0) {
    console.warn("[contact] Nenhum canal de envio configurado. Defina RESEND_* ou CONTACT_WEBHOOK_URL.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const delivered = configured.some((r) => r.status === "fulfilled" && r.value === true);
  if (!delivered) {
    for (const r of configured) if (r.status === "rejected") console.error("[contact] Falha no envio:", r.reason);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
