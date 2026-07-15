import { siteConfig } from "@/content/site.config";

export function Hero() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-primary/10 to-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24 sm:py-32">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          {siteConfig.category.replace(/-/g, " ")}
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">{siteConfig.businessName}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{siteConfig.description}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Get in touch
          </a>
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
          >
            Call {siteConfig.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
