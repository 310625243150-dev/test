import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, CalendarClock, CalendarDays, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { clinic } from "@/data/clinic";
import {
  formatDate,
  today,
  useAppointments,
  type Appointment,
} from "@/lib/admin/appointments";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: `Clinic Admin Dashboard | ${clinic.name}` },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Private dashboard for clinic staff." },
    ],
  }),
  component: AdminDashboard,
});

function StatCard({
  label,
  value,
  icon: Icon,
  to,
  status,
  accent,
}: {
  label: string;
  value: number;
  icon: typeof Clock;
  to?: string;
  status?: string;
  accent?: boolean;
}) {
  const body = (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-5 shadow-sm transition-colors ${
        accent
          ? "border-amber-200 bg-amber-50 hover:bg-amber-100/70"
          : "border-border bg-background hover:bg-accent/40"
      }`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
          accent ? "bg-amber-100 text-amber-700" : "bg-primary/10 text-primary"
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-2xl font-bold leading-none text-foreground">{value}</p>
        <p className="mt-1 text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );

  if (to === "/admin/appointments") {
    return (
      <Link to="/admin/appointments" search={{ status: status ?? "all" }}>
        {body}
      </Link>
    );
  }
  return body;
}

function AppointmentRow({ a }: { a: Appointment }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-0">
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{a.patient_name}</p>
        <p className="truncate text-sm text-muted-foreground">
          {a.service} · {formatDate(a.preferred_date)} · {a.preferred_time}
        </p>
      </div>
      <StatusBadge status={a.status} />
    </div>
  );
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="px-4 py-10 text-center">
      <p className="font-medium text-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

function AdminDashboard() {
  const { data, isLoading, isError, error } = useAppointments();
  const rows = data ?? [];
  const t = today();

  const todays = rows.filter((a) => a.preferred_date === t);
  const pending = rows.filter((a) => a.status === "pending");
  const confirmed = rows.filter((a) => a.status === "confirmed");
  const completed = rows.filter((a) => a.status === "completed");
  const upcoming = rows
    .filter((a) => a.preferred_date > t && a.status !== "cancelled")
    .sort((x, y) => x.preferred_date.localeCompare(y.preferred_date))
    .slice(0, 5);

  return (
    <AdminShell>
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Live appointment activity for {clinic.name}.
      </p>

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

      {!isLoading && !isError && (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Today's Appointments"
              value={todays.length}
              icon={CalendarDays}
              to="/admin/appointments"
            />
            <StatCard
              label={pending.length === 1 ? "Pending Request" : "Pending Requests"}
              value={pending.length}
              icon={Clock}
              to="/admin/appointments"
              status="pending"
              accent={pending.length > 0}
            />
            <StatCard
              label="Confirmed"
              value={confirmed.length}
              icon={CalendarClock}
              to="/admin/appointments"
              status="confirmed"
            />
            <StatCard
              label="Completed"
              value={completed.length}
              icon={CheckCircle2}
              to="/admin/appointments"
              status="completed"
            />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-border bg-background shadow-sm">
              <header className="border-b border-border px-4 py-3">
                <h2 className="font-semibold text-foreground">Today's appointments</h2>
              </header>
              {todays.length ? (
                todays.map((a) => <AppointmentRow key={a.id} a={a} />)
              ) : (
                <Empty
                  title="Nothing scheduled today"
                  text="Appointments booked for today will appear here."
                />
              )}
            </section>

            <section className="rounded-2xl border border-border bg-background shadow-sm">
              <header className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="font-semibold text-foreground">Pending requests</h2>
                <Link
                  to="/admin/appointments"
                  search={{ status: "pending" }}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View all
                </Link>
              </header>
              {pending.length ? (
                pending.slice(0, 5).map((a) => <AppointmentRow key={a.id} a={a} />)
              ) : (
                <Empty title="No pending requests" text="You're all caught up." />
              )}
            </section>

            <section className="rounded-2xl border border-border bg-background shadow-sm lg:col-span-2">
              <header className="border-b border-border px-4 py-3">
                <h2 className="font-semibold text-foreground">Upcoming appointments</h2>
              </header>
              {upcoming.length ? (
                upcoming.map((a) => <AppointmentRow key={a.id} a={a} />)
              ) : (
                <Empty
                  title="No upcoming appointments"
                  text="New appointment requests will appear here."
                />
              )}
            </section>
          </div>
        </>
      )}
    </AdminShell>
  );
}
