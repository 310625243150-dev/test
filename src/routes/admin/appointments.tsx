import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  Loader2,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { clinic } from "@/data/clinic";
import {
  canTransition,
  formatDate,
  formatDateTime,
  matchesDateFilter,
  matchesSearch,
  telHref,
  useAppointments,
  useUpdateStatus,
  whatsappHrefForPatient,
  type Appointment,
  type AppointmentStatus,
  type DateFilter,
} from "@/lib/admin/appointments";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | AppointmentStatus;

export const Route = createFileRoute("/admin/appointments")({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = String(search['status'] ?? "all");
    const allowed: StatusFilter[] = ["all", "pending", "confirmed", "cancelled", "completed"];
    return { status: (allowed as string[]).includes(raw) ? (raw as StatusFilter) : "all" };
  },
  head: () => ({
    meta: [
      { title: `Appointments | ${clinic.name} Clinic Admin` },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Manage appointment requests." },
    ],
  }),
  component: AdminAppointments,
});

const STATUS_TABS: StatusFilter[] = ["all", "pending", "confirmed", "cancelled", "completed"];
const DATE_TABS: { value: DateFilter; label: string }[] = [
  { value: "any", label: "Any date" },
  { value: "today", label: "Today" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
];

function patientWhatsApp(a: Appointment) {
  return whatsappHrefForPatient(
    a.phone,
    `Hello ${a.patient_name}, this is ${clinic.name} regarding your appointment request for ${a.service} on ${formatDate(a.preferred_date)} at ${a.preferred_time}.`,
  );
}

function AdminAppointments() {
  const { status: statusParam } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data, isLoading, isError, error, refetch, isFetching } = useAppointments();
  const updateStatus = useUpdateStatus();

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState<DateFilter>("any");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [confirmCancel, setConfirmCancel] = useState<Appointment | null>(null);

  const rows = useMemo(() => {
    return (data ?? []).filter((a) => {
      if (statusParam !== "all" && a.status !== statusParam) return false;
      if (!matchesDateFilter(a, dateFilter)) return false;
      if (from && a.preferred_date < from) return false;
      if (to && a.preferred_date > to) return false;
      return matchesSearch(a, search);
    });
  }, [data, statusParam, dateFilter, from, to, search]);

  const current = selected ? (data ?? []).find((a) => a.id === selected.id) ?? selected : null;

  async function changeStatus(a: Appointment, next: AppointmentStatus) {
    if (!canTransition(a.status, next)) {
      toast.error(`An appointment that is ${a.status} cannot be marked ${next}.`);
      return;
    }
    try {
      await updateStatus.mutateAsync({ id: a.id, status: next });
      toast.success(`Appointment marked ${next}.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update the appointment.");
    }
  }

  function ActionButtons({ a, full }: { a: Appointment; full?: boolean }) {
    const busy = updateStatus.isPending;
    return (
      <div className={cn("flex flex-wrap gap-2", full && "w-full")}>
        {canTransition(a.status, "confirmed") && (
          <Button size="sm" disabled={busy} onClick={() => void changeStatus(a, "confirmed")}>
            Confirm
          </Button>
        )}
        {canTransition(a.status, "completed") && (
          <Button
            size="sm"
            variant="secondary"
            disabled={busy}
            onClick={() => void changeStatus(a, "completed")}
          >
            Mark Completed
          </Button>
        )}
        {canTransition(a.status, "cancelled") && (
          <Button
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirmCancel(a)}
            className="text-destructive hover:text-destructive"
          >
            Cancel
          </Button>
        )}
        {!canTransition(a.status, "confirmed") &&
          !canTransition(a.status, "completed") &&
          !canTransition(a.status, "cancelled") && (
            <span className="text-xs text-muted-foreground">No further actions</span>
          )}
      </div>
    );
  }

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} {rows.length === 1 ? "request" : "requests"} shown
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void refetch()} disabled={isFetching}>
          {isFetching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Refresh
        </Button>
      </div>

      {/* Filters */}
      <div className="mt-6 space-y-3 rounded-2xl border border-border bg-background p-4 shadow-sm">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search by name, phone or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => void navigate({ search: { status: s } })}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium capitalize transition-colors",
                statusParam === s
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent",
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {DATE_TABS.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setDateFilter(d.value)}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                dateFilter === d.value
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-accent",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-muted-foreground">
            From
            <Input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-1 w-auto"
            />
          </label>
          <label className="text-sm text-muted-foreground">
            To
            <Input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="mt-1 w-auto"
            />
          </label>
          {(from || to) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setFrom("");
                setTo("");
              }}
            >
              Clear dates
            </Button>
          )}
        </div>
      </div>

      {isLoading && (
        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading appointments…
        </div>
      )}

      {isError && (
        <div className="mt-6 flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error instanceof Error ? error.message : "Could not load appointments."}</span>
        </div>
      )}

      {!isLoading && !isError && rows.length === 0 && (
        <div className="mt-6 rounded-2xl border border-border bg-background p-10 text-center shadow-sm">
          <p className="font-medium text-foreground">
            {statusParam === "pending" ? "No pending requests" : "No appointments yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {statusParam === "pending"
              ? "You're all caught up."
              : "New appointment requests will appear here."}
          </p>
        </div>
      )}

      {!isLoading && !isError && rows.length > 0 && (
        <>
          {/* Desktop table */}
          <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-border bg-background shadow-sm lg:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr
                    key={a.id}
                    className="cursor-pointer border-b border-border last:border-0 hover:bg-accent/40"
                    onClick={() => setSelected(a)}
                  >
                    <td className="px-4 py-3 font-medium text-foreground">{a.patient_name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.phone}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.service}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.doctor ?? "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(a.preferred_date)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{a.preferred_time}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <ActionButtons a={a} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mt-6 space-y-3 lg:hidden">
            {rows.map((a) => (
              <div
                key={a.id}
                className="rounded-2xl border border-border bg-background p-4 shadow-sm"
              >
                <button
                  type="button"
                  className="w-full text-left"
                  onClick={() => setSelected(a)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">{a.patient_name}</p>
                      <p className="truncate text-sm text-muted-foreground">{a.phone}</p>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {a.service}
                    {a.doctor ? ` · ${a.doctor}` : ""}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(a.preferred_date)} · {a.preferred_time}
                  </p>
                </button>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <a href={telHref(a.phone)}>
                      <Phone className="mr-1.5 h-4 w-4" /> Call
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={patientWhatsApp(a)} target="_blank" rel="noreferrer">
                      <MessageCircle className="mr-1.5 h-4 w-4" /> WhatsApp
                    </a>
                  </Button>
                </div>
                <div className="mt-2">
                  <ActionButtons a={a} full />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Detail dialog */}
      <Dialog open={Boolean(current)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          {current && (
            <>
              <DialogHeader>
                <DialogTitle>{current.patient_name}</DialogTitle>
                <DialogDescription>Appointment request details</DialogDescription>
              </DialogHeader>

              <div className="space-y-3 text-sm">
                <StatusBadge status={current.status} />
                <dl className="grid grid-cols-3 gap-x-4 gap-y-2">
                  {[
                    ["Phone", current.phone],
                    ["Email", current.email || "—"],
                    ["Doctor", current.doctor || "—"],
                    ["Service", current.service],
                    ["Preferred date", formatDate(current.preferred_date)],
                    ["Preferred time", current.preferred_time],
                    ["Message", current.message || "—"],
                    ["Created at", formatDateTime(current.created_at)],
                    ["Appointment ID", current.id],
                  ].map(([label, value]) => (
                    <div key={label} className="col-span-3 grid grid-cols-3 gap-4">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="col-span-2 break-words text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap gap-2 pt-2">
                  <Button asChild variant="outline" size="sm">
                    <a href={telHref(current.phone)}>
                      <Phone className="mr-1.5 h-4 w-4" /> Call Patient
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href={patientWhatsApp(current)} target="_blank" rel="noreferrer">
                      <MessageCircle className="mr-1.5 h-4 w-4" /> WhatsApp Patient
                    </a>
                  </Button>
                </div>

                <div className="border-t border-border pt-3">
                  <ActionButtons a={current} full />
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Cancel confirmation */}
      <AlertDialog
        open={Boolean(confirmCancel)}
        onOpenChange={(open) => !open && setConfirmCancel(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel this appointment?</AlertDialogTitle>
            <AlertDialogDescription>
              {confirmCancel
                ? `${confirmCancel.patient_name} — ${formatDate(confirmCancel.preferred_date)} at ${confirmCancel.preferred_time}. This cannot be undone.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep appointment</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (confirmCancel) void changeStatus(confirmCancel, "cancelled");
                setConfirmCancel(null);
              }}
            >
              Cancel appointment
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminShell>
  );
}
