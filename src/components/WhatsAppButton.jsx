import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../utils/whatsapp";

/** Link to WhatsApp with a prefilled message. variant: forest | ivory | line | link */
export default function WhatsAppButton({ message, children, variant = "forest", icon = true, className = "", label, onClick }) {
  const style = variant === "link" ? "link inline-flex items-center gap-2" : `btn btn-${variant}`;
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${style} ${className}`} aria-label={label ? `${label} (opens WhatsApp)` : undefined} onClick={onClick}>
      {icon && <MessageCircle size={19} strokeWidth={2} aria-hidden="true" />}
      {children}
    </a>
  );
}
