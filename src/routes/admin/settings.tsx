import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { clinic } from "@/data/clinic";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({
    meta: [
      { title: `Settings | ${clinic.name} Clinic Admin` },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Clinic information used across the website." },
    ],
  }),
  component: AdminSettings,
});

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-border px-4 py-3 last:border-0">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="break-words font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function AdminSettings() {
  return (
    <AdminShell>
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Clinic information used across the public website.
      </p>

      <div className="mt-6 rounded-2xl border border-border bg-background shadow-sm">
        <Row icon={Building2} label="Clinic name" value={clinic.name} />
        <Row icon={Phone} label="Phone" value={clinic.phone} />
        <Row icon={MessageCircle} label="WhatsApp" value={`+${clinic.whatsappNumber}`} />
        <Row icon={Mail} label="Email" value={clinic.email} />
        <Row icon={MapPin} label="Address" value={clinic.addressFull} />
        <Row
          icon={Clock}
          label="Opening hours"
          value={clinic.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}
        />
      </div>

      <p className="mt-4 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        These values are the single source of truth for the whole website and live in
        <code className="mx-1 rounded bg-background px-1.5 py-0.5 text-xs">src/data/clinic.ts</code>.
        Editing them there updates the header, footer, contact page, maps, WhatsApp links and SEO
        data everywhere at once.
      </p>
    </AdminShell>
  );
}
