import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { clinic } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Variant = "brand" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  brand:
    "bg-[#25D366] text-white shadow-soft hover:-translate-y-0.5 hover:shadow-lift border border-transparent",
  outline:
    "border border-border bg-background text-foreground hover:border-primary hover:text-primary",
  ghost: "text-foreground hover:text-primary",
};

/**
 * Reusable WhatsApp CTA. The number always comes from clinic.ts and the
 * message is URL-encoded — nothing is ever sent automatically, WhatsApp simply
 * opens with the text pre-filled for the patient to review and send.
 */
export function WhatsAppButton({
  message,
  label = "WhatsApp Us",
  variant = "brand",
  className = "",
  icon = true,
  children,
}: {
  message?: string;
  label?: string;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  children?: ReactNode;
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${label} — opens WhatsApp chat with ${clinic.name} in a new tab`}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all ${variants[variant]} ${className}`}
    >
      {icon && <MessageCircle className="h-4 w-4" aria-hidden="true" />}
      {children ?? label}
    </a>
  );
}
