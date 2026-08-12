import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle, CalendarCheck, Navigation } from "lucide-react";
import { clinic, services } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { socialIconMap } from "./icons";
import { Logo } from "./Logo";
import { DemoNotice } from "./DemoNotice";

const quickLinks = [
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/doctors", label: "Our Doctors" },
  { to: "/appointment", label: "Book Appointment" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface pb-20 sm:pb-0">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {clinic.description}
          </p>
          <div className="mt-5 flex gap-2">
            {clinic.socials.map((s) => {
              const Icon = socialIconMap[s.platform];
              if (!Icon) return null;
              return (
                <a
                  key={s.platform}
                  href={s.url}
                  aria-label={s.platform}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
          <Link
            to="/appointment"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-dark"
          >
            <CalendarCheck className="h-4 w-4" /> Book Appointment
          </Link>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-wide uppercase">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-wide uppercase">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link to="/services" className="transition-colors hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-wide uppercase">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{clinic.addressFull}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={clinic.phoneHref} className="hover:text-primary">
                {clinic.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-primary"
              >
                WhatsApp us
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${clinic.email}`} className="hover:text-primary">
                {clinic.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a
                href={clinic.maps.googleMapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-primary"
              >
                View on Google Maps
              </a>
            </li>
            <li className="flex gap-2.5">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a
                href={clinic.maps.directionsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-primary"
              >
                Get directions
              </a>
            </li>
          </ul>
          <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-sm">
            <p className="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Opening Hours
            </p>
            {clinic.hours.map((h) => (
              <p key={h.days} className="flex justify-between gap-3 py-0.5">
                <span className="text-muted-foreground">{h.days}</span>
                <span className="font-medium">{h.time}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page space-y-3 py-5 text-xs text-muted-foreground">
          <DemoNotice />
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {clinic.name}. All rights reserved.
            </p>
            <p className="flex gap-4">
              <a href="#" className="hover:text-primary">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary">
                Terms of Service
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
