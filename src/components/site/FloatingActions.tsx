import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { clinic } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Mobile sticky call / WhatsApp bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur sm:hidden">
        <a
          href={clinic.phoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background text-sm font-semibold text-foreground"
        >
          <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp
        </a>
      </div>

      <div className="fixed right-4 bottom-20 z-50 hidden flex-col items-end gap-3 sm:right-6 sm:bottom-6 sm:flex">
        {show ? (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:text-primary hover:shadow-lift"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        ) : null}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Message ${clinic.name} on WhatsApp`}
          className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105"
        >
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
          <span className="sr-only">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
