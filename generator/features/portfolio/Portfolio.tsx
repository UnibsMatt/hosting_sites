import Image from "next/image";
import { siteConfig } from "@/content/site.config";

export function Portfolio() {
  const items = siteConfig.content.portfolio ?? [];

  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Portfolio</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="relative aspect-[16/10]">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              {item.description && <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
