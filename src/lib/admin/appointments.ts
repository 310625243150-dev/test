import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Appointment = Tables<"appointments">;
export type AppointmentStatus = "pending" | "confirmed" | "cancelled" | "completed";

export const STATUSES: AppointmentStatus[] = ["pending", "confirmed", "cancelled", "completed"];

/** Allowed status transitions — anything else is rejected in the UI. */
const TRANSITIONS: Record<AppointmentStatus, AppointmentStatus[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["completed", "cancelled"],
  cancelled: [],
  completed: [],
};

export function canTransition(from: string, to: AppointmentStatus): boolean {
  const list = TRANSITIONS[(from as AppointmentStatus) ?? "pending"];
  return Boolean(list?.includes(to));
}

export const appointmentsKey = ["admin", "appointments"] as const;

export function useAppointments() {
  return useQuery({
    queryKey: appointmentsKey,
    queryFn: async (): Promise<Appointment[]> => {
      const { data, error } = await supabase
        .from("appointments")
        .select("*")
        .order("preferred_date", { ascending: false })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useUpdateStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: AppointmentStatus }) => {
      const { data, error } = await supabase
        .from("appointments")
        .update({ status })
        .eq("id", id)
        .select()
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("You do not have permission to update this appointment.");
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: appointmentsKey });
    },
  });
}

/* ------------------------------- formatting ------------------------------ */

export function formatDate(value: string | null): string {
  if (!value) return "—";
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function formatDateTime(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isoDay(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export const today = () => isoDay(0);
export const tomorrow = () => isoDay(1);

export type DateFilter = "any" | "today" | "tomorrow" | "upcoming" | "past";

export function matchesDateFilter(a: Appointment, filter: DateFilter): boolean {
  const d = a.preferred_date;
  if (!d) return filter === "any";
  switch (filter) {
    case "today":
      return d === today();
    case "tomorrow":
      return d === tomorrow();
    case "upcoming":
      return d >= today();
    case "past":
      return d < today();
    default:
      return true;
  }
}

export function matchesSearch(a: Appointment, term: string): boolean {
  const q = term.trim().toLowerCase();
  if (!q) return true;
  return [a.patient_name, a.phone, a.email].some((v) => (v ?? "").toLowerCase().includes(q));
}

/** Digits-only international number for wa.me links. */
export function whatsappHrefForPatient(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const normalised = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalised}?text=${encodeURIComponent(message)}`;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
