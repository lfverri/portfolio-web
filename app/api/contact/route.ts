const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const runtime = "nodejs";

function textField(value: unknown, maximumLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maximumLength) : "";
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ message: "Confira os campos e tente novamente." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  if (textField(fields.company_website, 200)) return Response.json({ ok: true });

  const name = textField(fields.name, 100);
  const email = textField(fields.email, 254);
  const subject = textField(fields.subject, 120).replace(/[\r\n]+/g, " ");
  const message = textField(fields.message, 4000);
  if (!name || !emailPattern.test(email) || !subject || message.length < 10) {
    return Response.json({ message: "Confira nome, email, assunto e mensagem." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return Response.json({ message: "O envio de mensagens ainda está sendo configurado." }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfólio: ${subject}`,
      text: `Nome: ${name}\nEmail: ${email}\nAssunto: ${subject}\n\n${message}`,
    }),
  }).catch(() => null);

  if (!response?.ok) return Response.json({ message: "Não foi possível enviar agora. Tente novamente mais tarde." }, { status: 502 });
  return Response.json({ ok: true, message: "Mensagem enviada." });
}
