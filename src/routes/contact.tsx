import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  Send,
  Navigation,
  CalendarCheck,
} from "lucide-react";
import { clinic } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { MapEmbed } from "@/components/site/MapEmbed";
import { DemoNotice } from "@/components/site/DemoNotice";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact & Location | ${clinic.name}` },
      {
        name: "description",
        content: `Visit ${clinic.name} in ${clinic.address.locality}. Call ${clinic.phone}, message the clinic on WhatsApp, get directions or send an enquiry online.`,
      },
      { property: "og:title", content: `Contact ${clinic.name}` },
      {
        property: "og:description",
        content: "Address, phone, WhatsApp, email, directions and opening hours.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const fieldClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition-shadow placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15 sm:text-sm";
const labelClass = "mb-1.5 block text-sm font-medium";

function ContactPage() {
  const [sent, setSent] = useState(false);

  const details = [
    { icon: MapPin, label: "Address", value: clinic.addressFull },
    { icon: Phone, label: "Phone", value: clinic.phone, href: clinic.phoneHref },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Message the clinic",
      href: buildWhatsAppUrl(),
    },
    { icon: Mail, label: "Email", value: clinic.email, href: `mailto:${clinic.email}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={`${clinic.name} — easy to reach`}
        subtitle="Call, message on WhatsApp or drop by — the front desk answers every enquiry during clinic hours."
      />

      <section className="container-page pt-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={clinic.phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-dark"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </a>
          <a
            href={clinic.maps.directionsUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <Navigation className="h-4 w-4 text-primary" /> Get Directions
          </a>
          <Link
            to="/appointment"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <CalendarCheck className="h-4 w-4 text-primary" /> Book Appointment
          </Link>
        </div>
      </section>


      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="flex gap-4 rounded-[20px] border border-border bg-card p-6 shadow-soft"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {d.label}
                    </p>
                    {d.href ? (
                      <a
                        href={d.href}
                        target={d.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer noopener"
                        className="text-base font-medium break-words hover:text-primary"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-base font-medium">{d.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex gap-4 rounded-[20px] border border-border bg-card p-6 shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Opening Hours
                  </p>
                  {clinic.hours.map((h) => (
                    <p key={h.days} className="text-sm">
                      <span className="font-medium">{h.days}:</span>{" "}
                      <span className="text-muted-foreground">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>

              <MapEmbed />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-9">
              <h2 className="font-display text-2xl font-bold">Send us a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Questions about a service, a report or booking? Write to us.
              </p>
              {sent ? (
                <div className="mt-10 rounded-2xl bg-primary-soft p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
                  <p className="mt-4 font-display text-lg font-bold">Message Received</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We'll get back to you during clinic hours.
                  </p>
                </div>
              ) : (
                <form
                  className="mt-7 grid gap-5"
                  noValidate={false}
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div>
                    <label className={labelClass} htmlFor="c-name">
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Full name"
                      className={fieldClass}
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="c-email">
                        Email <span className="text-primary">*</span>
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required
                        maxLength={255}
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="c-phone">
                        Phone <span className="text-primary">*</span>
                      </label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        required
                        pattern="[0-9+()\-\s]{7,20}"
                        autoComplete="tel"
                        placeholder="+91 90000 00000"
                        className={fieldClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="c-msg">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      rows={5}
                      required
                      maxLength={1000}
                      placeholder="How can we help?"
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lift"
                  >
                    <Send className="h-4 w-4" /> Send Message
                  </button>
                  <DemoNotice />
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
