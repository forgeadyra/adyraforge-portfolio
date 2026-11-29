/** Click-to-chat button. Renders nothing without a link (WHATSAPP_NUMBER unset). */
export function WhatsAppLink({
  href,
  className = "",
}: {
  href: string | null;
  className?: string;
}) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn-ghost ${className}`}>
      Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
