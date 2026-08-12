import { Link } from "@tanstack/react-router";
import { GraduationCap, BriefcaseMedical, CalendarDays, Languages, Stethoscope } from "lucide-react";
import type { doctors } from "@/data/clinic";

type Doctor = (typeof doctors)[number];

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const d = doctor;
  const rows = [
    { icon: GraduationCap, label: "Qualification", value: d.qualification },
    { icon: BriefcaseMedical, label: "Experience", value: d.experience },
    { icon: CalendarDays, label: "Available", value: d.days },
    { icon: Languages, label: "Languages", value: d.languages },
  ];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <img
        src={d.photo}
        alt={`Portrait of ${d.name}`}
        loading="lazy"
        width={800}
        height={800}
        className="aspect-square w-full bg-surface object-cover"
      />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold">{d.name}</h3>
        <p className="mt-1 text-sm font-medium text-primary">{d.specialization}</p>
        <ul className="mt-4 flex-1 space-y-2.5 text-sm text-muted-foreground">
          {rows.map((r) => (
            <li key={r.label} className="flex gap-2.5">
              <r.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="sr-only">{r.label}: </span>
                {r.value}
              </span>
            </li>
          ))}
        </ul>
        <Link
          to="/appointment"
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-soft px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Stethoscope className="h-4 w-4" /> Book Appointment
        </Link>
      </div>
    </article>
  );
}
