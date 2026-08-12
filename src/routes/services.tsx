import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { clinic, services } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: `Dental Services | ${clinic.name}` },
      {
        name: "description",
        content:
          "Dental consultation, teeth cleaning, checkups, whitening, fillings, root canal treatment, crowns, bridges, dentures, pediatric dentistry and gum care.",
      },
      { property: "og:title", content: `Dental Services | ${clinic.name}` },
      {
        property: "og:description",
        content: "Routine, restorative and cosmetic dental treatment in one clinic.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Dental care for every stage of life"
        subtitle="From routine checkups and cleaning to fillings, root canals, crowns and dentures — all in one clinic."
      />

      <section className="container-page py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="Three simple steps to care"
            subtitle="A clear path from booking to follow-up, with no guesswork in between."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Book your slot",
                d: "Choose a doctor, date and time online or over the phone.",
              },
              {
                n: "02",
                t: "Meet your doctor",
                d: "Unhurried consultation with diagnostics available on site.",
              },
              {
                n: "03",
                t: "Follow up",
                d: "Prescription, reports and clear guidance on next steps.",
              },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.07}>
                <div className="h-full rounded-[20px] border border-border bg-card p-7 shadow-soft">
                  <span className="font-display text-3xl font-extrabold text-primary/30">{s.n}</span>
                  <h3 className="mt-3 font-display text-lg font-bold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Contact our clinic team and we will help you choose the right consultation for your
              concern.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-dark"
              >
                Contact our clinic team <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={clinic.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-7 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" /> {clinic.phone}
              </a>
              <a
                href={buildWhatsAppUrl("Hello, I would like help choosing the right dental service.")}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-7 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}
