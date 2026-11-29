import { site } from "./site";

/**
 * wa.me click-to-chat link from the server-only WHATSAPP_NUMBER env var
 * (international format, e.g. "+91 98765 43210"). Null when unset or invalid,
 * so the button simply doesn't render. Server components only: the value is
 * read at build/ISR time and only the link reaches the page.
 */
export function whatsappUrl(raw = process.env.WHATSAPP_NUMBER): string | null {
  const digits = (raw ?? "").replace(/[\s()+-]/g, "");
  // E.164: up to 15 digits, no leading zero (country code first).
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  const text = `Hi ${site.founder}, I'd like to talk about a website project.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
