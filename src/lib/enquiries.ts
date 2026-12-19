import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(50),
  subject: z.string().trim().max(300),
  message: z.string().trim().min(1).max(5000),
  vehicleId: z.string().uuid().nullable(),
  vehicleLabel: z.string().trim().max(300).nullable(),
  trap: z.string().max(500),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function enquiryNotification(data: EnquiryInput) {
  return {
    subject: "New customer enquiry — Autobridge Motors Ireland",
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Vehicle: ${data.vehicleLabel || "General enquiry"}`,
      `Subject: ${data.subject || "General enquiry"}`,
      "",
      data.message,
    ].join("\n"),
    replyTo: data.email,
  };
}