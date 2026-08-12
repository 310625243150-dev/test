import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, HeartHandshake, Users, Sparkles } from "lucide-react";
import { clinic, doctors, clinicPhotos, demoMode } from "@/data/clinic";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About Us | ${clinic.name}` },
      {
        name: "description",
        content: `Learn about ${clinic.name} in ${clinic.address.locality} — our approach to dental care, our team and our clinic facilities.`,
      },
      { property: "og:title", content: `About ${clinic.name}` },
      {
        property: "og:description",
        content: "Neighbourhood dental care built on clear communication and continuity.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: HeartHandshake,
    title: "Care that listens",
    text: "Unhurried consultations where your questions get proper answers.",
  },
  {
    icon: Users,
    title: "Continuity of care",
    text: "See the same doctor across visits so nothing gets lost between appointments.",
  },
  {
    icon: Sparkles,
    title: "A calm environment",
    text: "Clean, comfortable consultation rooms and a welcoming reception area.",
  },
];

function AboutPage() {
  const mainPhoto = clinicPhotos[0];

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={`Dental care in ${clinic.address.locality}`}
        subtitle={clinic.description}
      />

      <section className="container-page py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            {mainPhoto && (
              <img
                src={mainPhoto.src}
                alt={mainPhoto.alt}
                loading="lazy"
                width={mainPhoto.width}
                height={mainPhoto.height}
                className="aspect-4/3 w-full rounded-3xl bg-surface object-cover shadow-lift"
              />
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-bold sm:text-4xl">Our approach</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {clinic.name} was set up around a simple idea: a family should be able to see a dentist
              who knows them, in a place that is easy to reach, without a confusing process in
              between. Checkups, cleaning, fillings and restorative treatment all happen under one
              roof.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              You will always know what the assessment is, what the next step involves and how to
              reach us if something changes.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[20px] border border-border bg-card p-6 shadow-soft">
                <Target className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-display font-bold">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To make clear, high-quality dental care easy to access for every family
                  nearby.
                </p>
              </div>
              <div className="rounded-[20px] border border-border bg-card p-6 shadow-soft">
                <Eye className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-display font-bold">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To be the clinic families turn to first — for prevention, not only for illness.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Meet the Dentists"
            title="Qualified dentists, personal attention"
            subtitle="Continuity is part of the treatment — you see a doctor who already knows your history."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d, i) => (
              <Reveal key={d.id} delay={(i % 4) * 0.06}>
                <div className="h-full rounded-[20px] border border-border bg-card p-6 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
                  <img
                    src={d.photo}
                    alt={`Portrait of ${d.name}`}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="mx-auto h-24 w-24 rounded-full bg-surface object-cover"
                  />
                  <h3 className="mt-4 font-display font-bold">{d.name}</h3>
                  <p className="mt-1 text-sm text-primary">{d.specialization}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{d.qualification}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="What we stand for"
          title="How we work with patients"
          subtitle="Simple commitments that shape every visit."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <div className="h-full rounded-[20px] border border-border bg-card p-7 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Clinic Gallery" title="A calm, modern space to be cared for" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {clinicPhotos.map((g, i) => (
              <Reveal key={g.alt} delay={i * 0.07}>
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  width={g.width}
                  height={g.height}
                  className="aspect-4/3 w-full rounded-[20px] bg-background object-cover shadow-soft transition-transform duration-500 hover:scale-[1.02]"
                />
              </Reveal>
            ))}
          </div>
          {demoMode && (
            <p className="mt-8 text-center text-xs text-muted-foreground">
              Photographs shown are illustrative placeholders for this demo site.
            </p>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
