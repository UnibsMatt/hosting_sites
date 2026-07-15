import { siteConfig } from "@/content/site.config";
import type { OpeningHours as OpeningHoursType } from "@/content/types";

const DAYS: { key: keyof OpeningHoursType; label: string }[] = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];

export function OpeningHours() {
  const hours = siteConfig.openingHours;

  return (
    <section id="opening-hours" className="mx-auto max-w-3xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Opening hours</h2>
      <div className="mt-10 divide-y divide-border rounded-xl border border-border bg-card">
        {DAYS.map(({ key, label }) => {
          const day = hours[key];
          return (
            <div key={key} className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="font-medium text-foreground">{label}</span>
              <span className="text-muted-foreground">{day.closed ? "Closed" : `${day.open} – ${day.close}`}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
