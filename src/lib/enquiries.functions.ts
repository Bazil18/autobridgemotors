import { createServerFn } from "@tanstack/react-start";
import { enquirySchema, enquiryNotification } from "./enquiries";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      vehicle_id: data.vehicleId,
      vehicle_label: data.vehicleLabel,
      handled: false,
    });
    if (error) {
      console.error("Enquiry could not be stored", error.code);
      return { ok: false };
    }
    // Keep all submissions, but do not email the owner for honeypot entries.
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner(enquiryNotification(data), {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `enquiry-${id}`,
      });
    }
    return { ok: true };
  });