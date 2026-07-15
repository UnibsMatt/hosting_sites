import Image from "next/image";
import { siteConfig } from "@/content/site.config";

export function Gallery() {
  const items = siteConfig.content.gallery ?? [];

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Gallery</h2>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.src} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
            <Image src={item.src} alt={item.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
