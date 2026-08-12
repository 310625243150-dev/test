import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, CalendarCheck, Quote, ArrowRight, MapPin, Clock, Navigation } from "lucide-react";
import {
  clinic,
  services,
  stats,
  testimonials,
  highlights,
  trustPoints,
  heroImage,
  demoMode,
} from "@/data/clinic";
import { getIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServiceCard } from "@/components/site/ServiceCard";
import { MapEmbed } from "@/components/site/MapEmbed";
import { CtaBanner } from "@/components/site/CtaBanner";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${clinic.name} | Dental Clinic in ${clinic.address.locality}` },
      {
        name: "description",
        content: `Professional dental care and convenient appointment booking at ${clinic.name} in ${clinic.address.locality}.`,
      },
      { property: "og:title", content: `${clinic.name} | Dental Clinic` },
      {
        property: "og:description",
        content:
          "Professional dental care focused on your comfort, oral health, and confident smile.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="gradient-hero relative overflow-hidden">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary shadow-soft">
              <MapPin className="h-3.5 w-3.5" /> {clinic.tagline} · {clinic.address.locality}
            </span>
            <h1 className="mt-5 text-[2rem] leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">
              Your Smile Deserves the <span className="text-primary">Best Care</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Professional dental care focused on your comfort, oral health, and confident smile.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/appointment"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lift"
              >
                <CalendarCheck className="h-4 w-4" /> Book an Appointment
              </Link>
              <WhatsAppButton className="px-7" />
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((t) => {
                const Icon = getIcon(t.icon);
                return (
                  <li key={t.label} className="flex items-center gap-2 text-sm font-medium">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-soft text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    {t.label}
                  </li>
                );
              })}
            </ul>
          </Reveal>


          <Reveal delay={0.15} className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-primary-soft" />
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                fetchPriority="high"
                className="relative aspect-4/5 w-full rounded-3xl bg-surface object-cover shadow-lift"
              />
              <div className="absolute -bottom-6 left-1/2 w-[90%] -translate-x-1/2 rounded-2xl border border-border bg-background/95 p-4 shadow-lift backdrop-blur sm:-left-6 sm:w-auto sm:translate-x-0">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold">Open {clinic.hours[0]?.time}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {clinic.hours[0]?.days}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Dental care you can feel comfortable with"
          subtitle="Clear explanations, a clean and modern setup, and appointments that fit around your day."

        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((f, i) => {
            const Icon = getIcon(f.icon);
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="h-full rounded-[20px] border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {stats.length > 0 && (
        <section className="bg-surface py-14">
          <div className="container-page grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="text-center">
                  <p className="font-display text-4xl font-extrabold text-primary sm:text-5xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:text-sm">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete dental care under one roof"
          subtitle="Checkups and cleaning, fillings and root canals, crowns, dentures and children's dentistry."

        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Patient Feedback"
            title="What patients say"
            subtitle={
              demoMode
                ? "Sample feedback shown for demonstration — replace with real, consented reviews."
                : "Experiences shared by families we care for."
            }
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <figure className="flex h-full flex-col rounded-[20px] border border-border bg-card p-7 shadow-soft">
                  <Quote className="h-8 w-8 text-primary/25" />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-border pt-4">
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.detail}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Visit Us"
              title={`Find us in ${clinic.address.locality}`}
              subtitle={clinic.maps.parkingNote}
            />
            <Reveal className="mt-8 space-y-4">
              <p className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{clinic.addressFull}</span>
              </p>
              <div className="rounded-[20px] border border-border bg-card p-5 text-sm shadow-soft">
                <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Opening Hours
                </p>
                {clinic.hours.map((h) => (
                  <p key={h.days} className="flex justify-between gap-3 py-0.5">
                    <span className="text-muted-foreground">{h.days}</span>
                    <span className="font-medium">{h.time}</span>
                  </p>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.maps.directionsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark"
                >
                  <Navigation className="h-4 w-4" /> Get Directions
                </a>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" /> {clinic.phone}
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
