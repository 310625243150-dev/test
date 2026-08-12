import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const notificationSchema = z.object({
  id: z.string().min(1).max(100),
  patient_name: z.string().min(1).max(100),
  phone: z.string().min(1).max(20),
  email: z.string().max(255).nullable().optional(),
  doctor: z.string().max(120).nullable().optional(),
  service: z.string().min(1).max(120),
  preferred_date: z.string().max(20),
  preferred_time: z.string().max(20),
  message: z.string().max(1000).nullable().optional(),
});

/**
 * Notifies the clinic about a newly stored appointment request.
 *
 * Runs entirely server-side. Email credentials are read from environment
 * variables inside the handler and are never exposed to the browser. If no
 * email provider is configured the request is simply logged server-side —
 * the appointment is already safely stored in the database either way.
 */
export const notifyClinicOfAppointment = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => notificationSchema.parse(data))
  .handler(async ({ data }) => {
    const submittedAt = new Date().toISOString();
    const lines = [
      "New Appointment Request",
      "",
      `Patient Name: ${data.patient_name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email || "—"}`,
      `Doctor: ${data.doctor || "No preference"}`,
      `Service: ${data.service}`,
      `Preferred Date: ${data.preferred_date}`,
      `Preferred Time: ${data.preferred_time}`,
      `Message: ${data.message || "—"}`,
      `Appointment ID: ${data.id}`,
      `Submission Time: ${submittedAt}`,
    ];
    const body = lines.join("\n");

    const apiKey = process.env["RESEND_API_KEY"];
    const to = process.env["CLINIC_NOTIFICATION_EMAIL"];
    const from = process.env["CLINIC_NOTIFICATION_FROM"] ?? "onboarding@resend.dev";

    if (!apiKey || !to) {
      console.info("[appointment] notification skipped because email is not configured", {
        appointmentId: data.id,
      });
      return { notified: false as const };
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New Appointment Request — ${data.patient_name}`,
        text: body,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`[appointment] notification failed [${response.status}]: ${errorBody}`);
      return { notified: false as const };
    }

    return { notified: true as const };
  });
