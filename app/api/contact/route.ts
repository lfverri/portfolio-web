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
  const isEnglish = fields.locale === "en";
  if (textField(fields.company_website, 200)) return Response.json({ ok: true });

  const name = textField(fields.name, 100);
  const email = textField(fields.email, 254);
  const subject = textField(fields.subject, 120).replace(/[\r\n]+/g, " ");
  const message = textField(fields.message, 4000);
  if (!name || !emailPattern.test(email) || !subject || message.length < 10) {
    return Response.json({ message: isEnglish ? "Check your name, email, subject, and message." : "Confira nome, email, assunto e mensagem." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return Response.json({ message: isEnglish ? "Message delivery is still being configured." : "O envio de mensagens ainda está sendo configurado." }, { status: 503 });
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfólio: ${subject}`,
        text: `Nome: ${name}\nEmail: ${email}\nAssunto: ${subject}\n\n${message}`,
      }),
    });
  } catch {
    return Response.json({ message: isEnglish ? "Could not connect to the Resend API. Check your connection and try again." : "Não consegui conectar à API do Resend. Confira sua conexão e tente novamente." }, { status: 502 });
  }

  if (!response.ok) {
    const message = response.status === 401
      ? (isEnglish ? "Resend rejected the API key. Check RESEND_API_KEY and restart the local server." : "O Resend não aceitou a chave. Confira RESEND_API_KEY e reinicie o servidor local.")
      : response.status === 403
        ? (isEnglish ? "Resend blocked the sender or recipient. For testing, use onboarding@resend.dev and your Resend account email." : "O Resend bloqueou o remetente ou destinatário. No teste, use onboarding@resend.dev e o email da sua conta Resend.")
        : response.status === 422
          ? (isEnglish ? "Resend rejected an email field. Check the sender, recipient, and form details." : "O Resend rejeitou um campo do email. Confira remetente, destinatário e os dados do formulário.")
          : response.status === 429
            ? (isEnglish ? "The Resend sending limit was reached. Wait a moment and try again." : "O limite de envio do Resend foi atingido. Aguarde um pouco e tente novamente.")
            : (isEnglish ? `Resend returned HTTP ${response.status}. Check the Logs tab in your Resend dashboard.` : `O Resend respondeu com erro HTTP ${response.status}. Confira a aba Logs no painel do Resend.`);
    return Response.json({ message }, { status: 502 });
  }
  return Response.json({ ok: true, message: isEnglish ? "Message sent." : "Mensagem enviada." });
}
