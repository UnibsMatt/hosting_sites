import { Award, Clock, Heart, ShieldCheck, Sparkles, Star, Zap, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/content/site.config";

const ICONS: Record<string, LucideIcon> = { Sparkles, ShieldCheck, Clock, Star, Heart, Zap, Award };

export function Services() {
  const services = siteConfig.content.services ?? [];

  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">What we offer</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = (service.icon && ICONS[service.icon]) || Sparkles;
          return (
            <div key={service.title} className="rounded-xl border border-border bg-card p-6">
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
