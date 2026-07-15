import { siteConfig } from "@/content/site.config";

export function Map() {
  const query = encodeURIComponent(siteConfig.contact.address);

  return (
    <section id="map" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Find us</h2>
      <div className="mt-10 overflow-hidden rounded-xl border border-border">
        <iframe
          title={`Map showing ${siteConfig.businessName}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          className="h-96 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
