import { describe, expect, it } from "vitest";
import { enquirySchema, enquiryNotification } from "./enquiries";

const enquiry = {
  name: "Enquiry alert test",
  email: "enquiry-check@example.com",
  phone: "",
  subject: "Viewing request",
  message: "I am interested in arranging a viewing.",
  vehicleId: null,
  vehicleLabel: "Toyota Yaris 2021",
  trap: "",
};

describe("Customer enquiries", () => {
  it("keeps the customer's address as the reply destination", () => {
    expect(enquiryNotification(enquiry).replyTo).toBe("enquiry-check@example.com");
  });
  it("includes the vehicle and message in the owner alert", () => {
    const notice = enquiryNotification(enquiry);
    expect(notice.text).toContain("Toyota Yaris 2021");
    expect(notice.text).toContain(enquiry.message);
  });
  it("rejects invalid email addresses", () => {
    expect(enquirySchema.safeParse({ ...enquiry, email: "invalid" }).success).toBe(false);
  });
  it("rejects an empty customer message", () => {
    expect(enquirySchema.safeParse({ ...enquiry, message: " " }).success).toBe(false);
  });
});