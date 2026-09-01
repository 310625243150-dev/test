import { Link } from "@tanstack/react-router";
import { clinic } from "@/data/clinic";
import { getIcon } from "./icons";

export function Logo({ compact = false }: { compact?: boolean }) {
  const Mark = getIcon(clinic.logoIcon);
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label={clinic.name}>
      {clinic.logoImage ? (
        <img
          src={clinic.logoImage}
          alt={`${clinic.name} Logo`}
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-xl object-contain bg-white p-0.5 shadow-soft border border-border/40"
        />
      ) : (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft">
          <Mark className="h-5 w-5" />
        </span>
      )}
      <span className="min-w-0">
        <span className="block truncate font-display text-base font-bold sm:text-lg">
          {clinic.shortName}
        </span>
        {!compact && (
          <span className="block truncate text-[11px] tracking-wide text-muted-foreground uppercase">
            {clinic.logoSubtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
