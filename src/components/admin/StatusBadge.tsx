import { cn } from "@/lib/utils";

const STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 ring-amber-200",
  confirmed: "bg-primary/10 text-primary ring-primary/20",
  completed: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  cancelled: "bg-muted text-muted-foreground ring-border",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset",
        STYLES[status] ?? STYLES["cancelled"],
        className,
      )}
    >
      {status === "pending" && (
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden />
      )}
      {status}
    </span>
  );
}
