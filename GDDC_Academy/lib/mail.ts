import { Resend } from "resend";

/**
 * Resend client singleton. Domain `link.gddc-sh.de` is shared with LINK,
 * Mails sent from this site use sender `academy@link.gddc-sh.de`.
 */
let _resend: Resend | null = null;
export function getResend() {
  if (!_resend) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

export const DEFAULT_FROM =
  process.env.RESEND_DEFAULT_FROM ?? "GDDC Academy <academy@link.gddc-sh.de>";
export const REPLY_TO =
  process.env.RESEND_REPLY_TO ?? "academy-support@gddc-sh.de";

/**
 * Branded base wrapper for transactional emails.
 * Keeps inline CSS conservative for cross-client compatibility.
 */
export function brandedEmailWrapper(opts: {
  title: string;
  preheader?: string;
  bodyHtml: string;
  ctaLabel?: string;
  ctaUrl?: string;
  showLbaNotice?: boolean;
}): string {
  const accent = "#C4A418";
  const ink = "#111318";
  const mute = "#5C6370";
  const surface = "#F7F8FA";
  const line = "#D9DDE3";

  return `<!doctype html>
<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(opts.title)}</title></head>
<body style="margin:0;padding:0;background:${surface};font-family:Arial,Helvetica,sans-serif;color:${ink};">
${opts.preheader ? `<div style="display:none;font-size:1px;line-height:1px;color:${surface};">${escapeHtml(opts.preheader)}</div>` : ""}
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${surface};">
  <tr><td align="center" style="padding:24px;">
    <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px;width:100%;background:#fff;border-radius:8px;overflow:hidden;border:1px solid ${line};">
      <tr><td style="padding:18px 28px;background:#fff;border-bottom:1px solid ${line};">
        <span style="display:inline-block;padding:5px 10px;background:${accent};color:#fff;border-radius:999px;font-weight:700;font-size:13px;letter-spacing:-.01em;">GDDC</span>
        <span style="margin-left:8px;font-weight:600;color:${ink};">Academy</span>
      </td></tr>
      <tr><td style="padding:28px 28px 8px;">
        <h1 style="margin:0;font-size:20px;font-weight:700;color:${ink};">${escapeHtml(opts.title)}</h1>
      </td></tr>
      <tr><td style="padding:8px 28px 24px;font-size:14px;line-height:1.7;color:${ink};">
        ${opts.bodyHtml}
        ${opts.ctaUrl && opts.ctaLabel ? `<p style="margin:24px 0;"><a href="${escapeHtml(opts.ctaUrl)}" style="display:inline-block;background:${ink};color:#fff;text-decoration:none;padding:12px 24px;border-radius:6px;font-weight:700;">${escapeHtml(opts.ctaLabel)}</a></p>` : ""}
        ${opts.showLbaNotice ? `<p style="font-size:12px;color:${mute};margin:24px 0 0;border-left:3px solid ${accent};padding:8px 12px;background:#fdf6e3;">Hinweis: Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die behördliche A2-Prüfung erfolgt ausschließlich beim Luftfahrt-Bundesamt (LBA). Diese Plattform ersetzt die LBA-Prüfung nicht.</p>` : ""}
      </td></tr>
      <tr><td style="border-top:1px solid ${line};padding:18px 28px;font-size:11px;color:${mute};line-height:1.6;">
        GDDC GmbH · 24340 Eckernförde · <a href="mailto:academy-support@gddc-sh.de" style="color:${accent};text-decoration:none;">academy-support@gddc-sh.de</a><br>
        Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)<br>
        <a href="https://academy.gddc-sh.de/help/datenschutz" style="color:${accent};text-decoration:none;">Datenschutz</a> ·
        <a href="https://academy.gddc-sh.de/help/impressum" style="color:${accent};text-decoration:none;">Impressum</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendTransactionalMail(opts: {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  tags?: Record<string, string>;
}) {
  const client = getResend();
  return client.emails.send({
    from: DEFAULT_FROM,
    replyTo: REPLY_TO,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
    tags: opts.tags
      ? Object.entries(opts.tags).map(([name, value]) => ({ name, value }))
      : undefined,
  });
}
