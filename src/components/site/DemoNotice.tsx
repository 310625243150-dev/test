import { Info } from "lucide-react";
import { demoMode } from "@/data/clinic";

/**
 * Subtle, non-intrusive notice that this is a template/demo site.
 * Toggle with `demoMode` in src/data/clinic.ts.
 */
export function DemoNotice({ className = "" }: { className?: string }) {
  if (!demoMode) return null;
  return (
    <p
      className={`flex items-start gap-2 text-xs leading-relaxed text-muted-foreground ${className}`}
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" />
      <span>
        Demo website — clinic name, doctors, photos and content are illustrative placeholders.
      </span>
    </p>
  );
}

export function DemoRibbon() {
  if (!demoMode) return null;
  return (
    <div className="border-b border-border bg-surface">
      <p className="container-page py-2 text-center text-[11px] tracking-wide text-muted-foreground">
        Demo template — sample content shown for presentation purposes
      </p>
    </div>
  );
}
