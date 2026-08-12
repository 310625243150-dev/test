import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getIcon } from "./icons";

export function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  const Icon = getIcon(icon);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-primary-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="relative mt-5 font-display text-lg font-bold">{title}</h3>
      <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <Link
        to="/appointment"
        className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
      >
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
