import nodemailer from "nodemailer";

/**
 * Transactional email (password reset) via SMTP.
 *
 * No email service is configured yet. Set SMTP_* in .env (Gmail with
 * an App Password works: SMTP_HOST=smtp.gmail.com, SMTP_PORT=587).
 *
 * Until SMTP is configured:
 * - development: the mail is printed to the server console so the
 *   reset flow can be tested locally.
 * - production: sendMail returns an error and the caller must surface
 *   it — the user is NEVER told an email was sent when it was not.
 */

export type MailResult = { ok: true } | { ok: false; error: string };

function smtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

export async function sendMail(input: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<MailResult> {
  if (!smtpConfigured()) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        error:
          "Email service is not configured. Ask the shop owner to set up SMTP.",
      };
    }
    console.log(
      `[mail] To: ${input.to}\nSubject: ${input.subject}\n\n${input.text}`
    );
    return { ok: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: Number(process.env.SMTP_PORT ?? 587) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not send the email. Please try again." };
  }
}
