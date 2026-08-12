import { createFileRoute } from "@tanstack/react-router";
import { clinic, doctors, demoMode } from "@/data/clinic";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { DoctorCard } from "@/components/site/DoctorCard";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: `Meet Our Dental Team | ${clinic.name}` },
      {
        name: "description",
        content:
          "Meet the dental team — qualifications, specialties, languages and available days. Placeholder profiles pending confirmation from the clinic.",
      },
      { property: "og:title", content: `Meet Our Dental Team | ${clinic.name}` },
      {
        property: "og:description",
        content: "Dentists across general, restorative, pediatric and prosthetic dentistry.",
      },
      { property: "og:url", content: "/doctors" },
    ],
    links: [{ rel: "canonical", href: "/doctors" }],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Dentists"
        title="The team behind your smile"
        subtitle="Dentists across general, restorative, pediatric and prosthetic dentistry, with unhurried consultations."
      />
      <section className="container-page py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <Reveal key={d.id} delay={(i % 4) * 0.06}>
              <DoctorCard doctor={d} />
            </Reveal>
          ))}
        </div>
        {demoMode && (
          <p className="mt-10 text-center text-xs text-muted-foreground">
            Doctor profiles are editable placeholders — real names, qualifications and experience will be supplied by the clinic.
          </p>
        )}
      </section>
      <CtaBanner />
    </>
  );
}
