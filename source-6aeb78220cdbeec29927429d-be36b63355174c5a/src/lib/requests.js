// Envio das solicitações dos formulários (catálogo rápido, solicitar catálogo e contato)
// direto para o e-mail comercial, via FormSubmit (https://formsubmit.co).
// Não depende da API/banco de dados do site.

export const REQUEST_EMAIL = "2krepresentacoesoficial@gmail.com";
export const REQUEST_ENDPOINT = `https://formsubmit.co/ajax/${REQUEST_EMAIL}`;

const TYPE_LABELS = {
  catalog: "Solicitação de catálogo",
  contact: "Mensagem de contato",
  interest: "Interesse em produto",
};

// Monta o conteúdo do e-mail com rótulos legíveis, ignorando campos vazios.
export function buildEmailPayload(data) {
  const { type = "contact", name, company, city, state, whatsapp, email, business_type, interests, message, consent, origin } = data;
  const location = [city, state].filter(Boolean).join(" / ");

  const fields = {
    "Tipo de solicitação": TYPE_LABELS[type] || type,
    "Nome": name,
    "WhatsApp": whatsapp,
    "Empresa": company,
    "Cidade / Estado": location,
    "Tipo de negócio": business_type,
    "Categorias de interesse": Array.isArray(interests) ? interests.join(", ") : interests,
    "Mensagem": message,
    "Autorizou contato (LGPD)": consent ? "Sim" : "Não",
    "Enviado pela página": origin,
  };

  const payload = {};
  for (const [label, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") payload[label] = String(value).trim();
  }

  // "email" é o campo que o FormSubmit usa como "Responder para".
  if (email && String(email).trim()) payload.email = String(email).trim();

  payload._subject = `[Site 2K] ${TYPE_LABELS[type] || "Nova solicitação"} — ${name || "sem nome"}`;
  payload._template = "table";
  payload._captcha = "false";
  return payload;
}

// Aviso para a equipe no WhatsApp, via webhook do n8n.
export const LEAD_WEBHOOK = "https://evolution-n8n.jjbvuh.easypanel.host/webhook/site_2k_lead";

async function sendToEmail(payload) {
  const res = await fetch(REQUEST_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  let body = null;
  try { body = await res.json(); } catch { /* resposta sem JSON */ }
  const ok = res.ok && body && (body.success === true || body.success === "true");
  if (!ok) {
    console.warn("[FormSubmit] resposta:", res.status, body);
    throw new Error("FormSubmit recusou o envio");
  }
  return body;
}

async function sendToTeamWhatsApp(payload) {
  const res = await fetch(LEAD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  });
  if (!res.ok) {
    console.warn("[n8n] resposta:", res.status);
    throw new Error("n8n recusou o envio");
  }
  return true;
}

// Envia pelos dois caminhos (e-mail e WhatsApp da equipe).
// A solicitação só falha se os dois falharem.
export async function submitRequest(data) {
  const payload = buildEmailPayload(data);
  const results = await Promise.allSettled([sendToEmail(payload), sendToTeamWhatsApp(payload)]);
  if (results.every((r) => r.status === "rejected")) {
    throw new Error("Não foi possível enviar sua solicitação. Tente novamente ou chame no WhatsApp.");
  }
  return { email: results[0].status === "fulfilled", whatsapp: results[1].status === "fulfilled" };
}
