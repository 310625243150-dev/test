import { clinic } from "@/data/clinic";

export type AppointmentMessageInput = {
  name?: string;
  phone?: string;
  service?: string;
  doctor?: string;
  date?: string;
  time?: string;
  message?: string;
};

/** wa.me link for the clinic's configured number with a URL-encoded message. */
export function buildWhatsAppUrl(message: string = clinic.whatsappMessage): string {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Human-friendly date used in the WhatsApp message (e.g. "15 August 2026"). */
function formatDate(value?: string): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/** Builds the pre-filled appointment request text for WhatsApp. */
export function buildAppointmentMessage(input: AppointmentMessageInput): string {
  const lines = [
    `Hello ${clinic.name},`,
    "",
    "I would like to request a dental appointment.",
    "",
  ];

  const rows: [string, string | undefined][] = [
    ["Patient Name", input.name?.trim()],
    ["Phone", input.phone?.trim()],
    ["Service", input.service],
    ["Preferred Doctor", input.doctor],
    ["Preferred Date", formatDate(input.date)],
    ["Preferred Time", input.time],
  ];

  for (const [label, value] of rows) {
    if (value) lines.push(`${label}: ${value}`);
  }

  if (input.message?.trim()) {
    lines.push("", `Note: ${input.message.trim()}`);
  }

  lines.push("", "Please let me know the available slot.");
  return lines.join("\n");
}

/** Convenience: a ready-to-open WhatsApp link for an appointment request. */
export function buildAppointmentWhatsAppUrl(input: AppointmentMessageInput): string {
  return buildWhatsAppUrl(buildAppointmentMessage(input));
}
