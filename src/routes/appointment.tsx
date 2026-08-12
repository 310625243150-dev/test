import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  CalendarCheck,
  Clock,
  ShieldCheck,
  Phone,
  MessageCircle,
  Loader2,
  AlertCircle,
  Home,
  Info,
} from "lucide-react";
import { clinic, doctors, services, appointmentSettings } from "@/data/clinic";
import { supabase } from "@/integrations/supabase/client";
import { buildAppointmentWhatsAppUrl } from "@/lib/whatsapp";
import { notifyClinicOfAppointment } from "@/lib/appointments.functions";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/appointment")({
  head: () => ({
    meta: [
      { title: `Book a Dental Appointment | ${clinic.name}` },
      {
        name: "description",
        content: `Request a dental appointment at ${clinic.name} in ${clinic.address.locality} — choose a service, date and time, or book directly on WhatsApp.`,
      },
      { property: "og:title", content: `Book a Dental Appointment | ${clinic.name}` },
      {
        property: "og:description",
        content: "Choose a service, date and time — the clinic confirms every request personally.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/appointment" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/appointment" }],
  }),
  component: AppointmentPage,
});

const fieldBase =
  "w-full max-w-full rounded-xl border bg-background px-4 py-3 text-base outline-none transition-shadow placeholder:text-muted-foreground focus:ring-4 focus:ring-primary/15 sm:text-sm";
const labelClass = "mb-1.5 block text-sm font-medium";

type Values = {
  name: string;
  phone: string;
  email: string;
  doctor: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const empty: Values = {
  name: "",
  phone: "",
  email: "",
  doctor: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

function validate(v: Values, today: string) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  else if (v.name.trim().length > 100) e.name = "Name is too long.";
  if (!/^[0-9+()\-\s]{7,20}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";
  if (!v.service) e.service = "Please select a dental service.";
  if (!v.date) e.date = "Please choose a preferred date.";
  else if (v.date < today) e.date = "Please choose today or a future date.";
  if (!v.time) e.time = "Please choose a preferred time.";
  if (v.message.length > 1000) e.message = "Message is too long.";
  return e;
}

function AppointmentPage() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedValues, setSubmittedValues] = useState<Values>(empty);

  const { today, maxDate } = useMemo(() => {
    const now = new Date();
    const max = new Date(now);
    max.setDate(max.getDate() + appointmentSettings.maxDaysAhead);
    const iso = (d: Date) =>
      new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return { today: iso(now), maxDate: iso(max) };
  }, []);

  const set = (key: keyof Values) => (value: string) => {
    setValues((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const cls = (key: keyof Values) =>
    `${fieldBase} ${errors[key] ? "border-destructive focus:border-destructive" : "border-input focus:border-primary"}`;

  const Err = ({ k }: { k: keyof Values }) =>
    errors[k] ? (
      <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
        {errors[k]}
      </p>
    ) : null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return; // prevents duplicate submissions
    const next = validate(values, today);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const appointmentId = crypto.randomUUID();
      const { error } = await supabase
        .from("appointments")
        .insert({
          id: appointmentId,
          patient_name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim() || null,
          doctor: values.doctor || null,
          service: values.service,
          preferred_date: values.date,
          preferred_time: values.time,
          message: values.message.trim() || null,
          status: "pending",
        });

      if (error) {
        console.error("Appointment submission failed", {
          message: error?.message,
          code: error?.code,
          details: error?.details,
          hint: error?.hint,
        });
        setStatus("error");
        return;
      }

      // Success only after the database confirms the insert.
      setSubmittedValues(values);
      setValues(empty);
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Notify the clinic server-side; never blocks or fails the patient flow.
      void notifyClinicOfAppointment({
        data: {
          id: appointmentId,
          patient_name: submitSafe(values.name),
          phone: submitSafe(values.phone),
          email: values.email.trim() || null,
          doctor: values.doctor || null,
          service: values.service,
          preferred_date: values.date,
          preferred_time: values.time,
          message: values.message.trim() || null,
        },
      }).catch((err) => {
        console.error(
          "Clinic notification failed after appointment was stored",
          err instanceof Error ? { message: err.message } : { message: "Unknown notification error" },
        );
      });
    } catch (err) {
      console.error("Appointment submission failed", {
        message: err instanceof Error ? err.message : "Unexpected submission error",
        code: undefined,
        details: undefined,
        hint: undefined,
      });
      setStatus("error");
    }
  };

  const whatsappUrl = buildAppointmentWhatsAppUrl({
    name: values.name,
    phone: values.phone,
    service: values.service,
    doctor: values.doctor,
    date: values.date,
    time: values.time,
    message: values.message,
  });

  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title="Request your dental visit in under a minute"
        subtitle="Tell us which treatment you need and when suits you. The clinic confirms every request personally."
      />

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-9">
              {status === "success" ? (
                <div className="py-12 text-center">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-primary">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold">
                    {appointmentSettings.confirmation.title}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {appointmentSettings.confirmation.body}
                  </p>
                  <dl className="mx-auto mt-8 max-w-sm space-y-2 rounded-2xl border border-border bg-surface p-5 text-left text-sm">
                    {[
                      ["Name", submittedValues.name],
                      ["Service", submittedValues.service],
                      ["Doctor", submittedValues.doctor || "No preference"],
                      ["Preferred", `${submittedValues.date} · ${submittedValues.time}`],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4">
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd className="text-right font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <WhatsAppButton label="WhatsApp the Clinic" />
                    <a
                      href={clinic.phoneHref}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                    >
                      <Phone className="h-4 w-4 text-primary" /> Call the Clinic
                    </a>
                    <Link
                      to="/"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                    >
                      <Home className="h-4 w-4 text-primary" /> Back to Home
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                  <p className="text-xs text-muted-foreground sm:col-span-2">
                    Fields marked <span className="font-semibold text-primary">*</span> are required.
                  </p>

                  <div>
                    <label className={labelClass} htmlFor="name">
                      Full Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => set("name")(e.target.value)}
                      aria-invalid={!!errors.name}
                      placeholder="Full name"
                      className={cls("name")}
                    />
                    <Err k="name" />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone Number <span className="text-primary">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => set("phone")(e.target.value)}
                      aria-invalid={!!errors.phone}
                      placeholder="+91 90000 00000"
                      className={cls("phone")}
                    />
                    <Err k="phone" />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="email">
                      Email <span className="text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => set("email")(e.target.value)}
                      aria-invalid={!!errors.email}
                      placeholder="you@example.com"
                      className={cls("email")}
                    />
                    <Err k="email" />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="service">
                      Dental Service <span className="text-primary">*</span>
                    </label>
                    <select
                      id="service"
                      value={values.service}
                      onChange={(e) => set("service")(e.target.value)}
                      aria-invalid={!!errors.service}
                      className={cls("service")}
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    <Err k="service" />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="doctor">
                      Preferred Doctor{" "}
                      <span className="text-muted-foreground">(optional)</span>
                    </label>
                    <select
                      id="doctor"
                      value={values.doctor}
                      onChange={(e) => set("doctor")(e.target.value)}
                      className={cls("doctor")}
                    >
                      {appointmentSettings.allowNoDoctorPreference && (
                        <option value="">No preference</option>
                      )}
                      {doctors.map((d) => (
                        <option key={d.id} value={`${d.name} — ${d.specialization}`}>
                          {d.name} — {d.specialization}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="date">
                      Preferred Date <span className="text-primary">*</span>
                    </label>
                    <input
                      id="date"
                      type="date"
                      min={today}
                      max={maxDate}
                      value={values.date}
                      onChange={(e) => set("date")(e.target.value)}
                      aria-invalid={!!errors.date}
                      className={cls("date")}
                    />
                    <Err k="date" />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="time">
                      Preferred Time <span className="text-primary">*</span>
                    </label>
                    <select
                      id="time"
                      value={values.time}
                      onChange={(e) => set("time")(e.target.value)}
                      aria-invalid={!!errors.time}
                      className={cls("time")}
                    >
                      <option value="">Select a time</option>
                      {appointmentSettings.appointmentTimes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <Err k="time" />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="message">
                      Message <span className="text-muted-foreground">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => set("message")(e.target.value)}
                      aria-invalid={!!errors.message}
                      placeholder="Anything the clinic should know before your visit"
                      className={`${cls("message")} resize-none`}
                    />
                    <Err k="message" />
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive sm:col-span-2"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{appointmentSettings.errorMessage}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lift disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Submitting appointment
                          request...
                        </>
                      ) : (
                        <>
                          <CalendarCheck className="h-4 w-4" /> Submit Appointment Request
                        </>
                      )}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4" /> Book via WhatsApp
                    </a>
                  </div>

                  <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:col-span-2">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" />
                    <span>{appointmentSettings.privacyNote}</span>
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="space-y-4">
              <div className="rounded-[20px] border border-border bg-card p-6 shadow-soft">
                <h2 className="font-display text-lg font-bold">How it works</h2>
                <ol className="mt-4 space-y-4 text-sm text-muted-foreground">
                  {[
                    { icon: CalendarCheck, text: "Send your preferred service, date and time." },
                    { icon: Clock, text: appointmentSettings.leadTimeNote },
                    {
                      icon: ShieldCheck,
                      text: "Your request is only confirmed once the clinic contacts you.",
                    },
                  ].map((s, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                        <s.icon className="h-4 w-4" />
                      </span>
                      <span className="pt-1.5">{s.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[20px] border border-border bg-card p-6 shadow-soft">
                <h2 className="font-display text-lg font-bold">Prefer to talk?</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Call or message {clinic.name} during opening hours.
                </p>
                <div className="mt-4 grid gap-2">
                  <a
                    href={clinic.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark"
                  >
                    <Phone className="h-4 w-4" /> {clinic.phone}
                  </a>
                  <WhatsAppButton variant="outline" label="WhatsApp Us" />
                </div>
                <div className="mt-5 border-t border-border pt-4 text-sm">
                  <p className="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Opening Hours
                  </p>
                  {clinic.hours.map((h) => (
                    <p key={h.days} className="flex justify-between gap-3 py-0.5">
                      <span className="text-muted-foreground">{h.days}</span>
                      <span className="font-medium">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const submitSafe = (value: string) => value.trim();
