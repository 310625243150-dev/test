import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="gradient-hero border-b border-border">
      <div className="container-page py-16 text-center sm:py-20">
        <Reveal className="mx-auto max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
            {eyebrow}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
