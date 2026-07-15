import { CalendarCheck } from "lucide-react";
import { siteConfig } from "@/content/site.config";

export function Booking() {
  return (
    <section id="booking" className="mx-auto max-w-6xl px-4 py-20">
      <div className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-primary/5 p-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <CalendarCheck className="h-8 w-8 shrink-0 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Ready to book?</h2>
            <p className="mt-1 max-w-xl text-muted-foreground">
              Reserve your spot with {siteConfig.businessName} — call, email, or send a message and we&apos;ll
              confirm a time that works for you.
            </p>
          </div>
        </div>
        <a
          href={`tel:${siteConfig.contact.phone}`}
          className="shrink-0 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          Book now
        </a>
      </div>
    </section>
  );
}
