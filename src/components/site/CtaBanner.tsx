import { Link } from "@tanstack/react-router";
import { Phone, CalendarCheck, MapPin } from "lucide-react";
import { clinic } from "@/data/clinic";
import { WhatsAppButton } from "./WhatsAppButton";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section className="container-page py-16 sm:py-20">
      <Reveal>
        <div className="gradient-cta relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-lift sm:px-12">
          <div aria-hidden="true" className="absolute -top-20 -right-16 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-white/10" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              Book an Appointment
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/85">
              Choose a treatment and a time that suits you — the clinic confirms every request personally.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/appointment"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-background px-7 text-sm font-semibold text-primary shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-4 w-4" /> Book an Appointment
              </Link>
              <WhatsAppButton variant="ghost" className="border border-white/40 px-7 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground" />
              <a
                href={clinic.phoneHref}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> {clinic.phone}
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-primary-foreground/80">
              <MapPin className="h-4 w-4" /> {clinic.addressFull}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
