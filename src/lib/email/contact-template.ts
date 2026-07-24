import type { ContactInput } from "@/lib/validations/contact";

interface Meta {
  submittedAt: string;
  userAgent: string;
  ip: string;
}

/** Escape user-supplied strings before embedding in HTML. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderContactEmail(
  data: Pick<ContactInput, "name" | "email" | "subject" | "message">,
  meta: Meta
): { html: string; text: string } {
  const text = [
    `New portfolio message`,
    `--------------------------------`,
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Subject: ${data.subject}`,
    ``,
    data.message,
    ``,
    `--------------------------------`,
    `Sent:    ${meta.submittedAt}`,
    `IP:      ${meta.ip}`,
    `Agent:   ${meta.userAgent}`,
  ].join("\n");

  const html = `<!doctype html>
<html>
  <body style="margin:0;background:#0a0b0f;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6e9ef;padding:32px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#12141b;border:1px solid #22252f;border-radius:16px;overflow:hidden">
      <tr><td style="height:4px;background:linear-gradient(90deg,#3b82f6,#a855f7)"></td></tr>
      <tr><td style="padding:28px 28px 8px">
        <p style="margin:0;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#8b93a7">New portfolio message</p>
        <h1 style="margin:8px 0 0;font-size:20px;color:#fff">${esc(data.subject)}</h1>
      </td></tr>
      <tr><td style="padding:16px 28px">
        <p style="margin:0 0 4px;font-size:14px;color:#e6e9ef"><strong>${esc(data.name)}</strong></p>
        <a href="mailto:${esc(data.email)}" style="font-size:14px;color:#3b82f6;text-decoration:none">${esc(data.email)}</a>
        <div style="margin-top:16px;padding:16px;background:#0d0f15;border:1px solid #22252f;border-radius:12px;font-size:14px;line-height:1.6;color:#c7ccd8;white-space:pre-wrap">${esc(data.message)}</div>
      </td></tr>
      <tr><td style="padding:8px 28px 28px;border-top:1px solid #22252f">
        <p style="margin:12px 0 0;font-size:12px;color:#6b7280">Sent ${esc(meta.submittedAt)}<br/>IP ${esc(meta.ip)} · ${esc(meta.userAgent)}</p>
      </td></tr>
    </table>
  </body>
</html>`;

  return { html, text };
}
