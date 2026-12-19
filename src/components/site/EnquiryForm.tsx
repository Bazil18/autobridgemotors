import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  vehicleId?: string;
  vehicleLabel?: string;
  showSubject?: boolean;
}

export function EnquiryForm({ vehicleId, vehicleLabel, showSubject }: Props) {
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const sendEnquiry = useServerFn(submitEnquiry);
  const [message, setMessage] = useState(
    vehicleLabel ? `I'm interested in the ${vehicleLabel}. Is it still available?` : "",
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    pending.current = true;
    setSending(true);
    try {
      const result = await sendEnquiry({ data: {
        vehicleId: vehicleId ?? null,
        vehicleLabel: vehicleLabel ?? null,
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        subject: showSubject ? String(data.get("subject") ?? "") : (vehicleLabel ?? "General"),
        message: String(data.get("message") ?? ""),
        trap: String(data.get("website") ?? ""),
      } });
      if (!result.ok) {
        toast.error("Sorry, that didn't send. Please call or WhatsApp us instead.");
        return;
      }
      toast.success("Thanks — we've got your message.");
      form.reset();
      setMessage("");
    } catch {
      toast.error("Sorry, that didn't send. Please call or WhatsApp us instead.");
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div hidden aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required maxLength={200} autoComplete="name" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" name="phone" type="tel" maxLength={50} autoComplete="tel" />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required maxLength={320} autoComplete="email" />
      </div>
      {showSubject && (
        <div className="grid gap-2">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" name="subject" maxLength={300} placeholder="Vehicle you're interested in, or a question" />
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={5000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <Button type="submit" size="lg" disabled={sending} className="uppercase tracking-widest">
        {sending ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
