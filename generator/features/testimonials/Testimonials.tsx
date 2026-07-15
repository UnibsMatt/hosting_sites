import { Star } from "lucide-react";
import { siteConfig } from "@/content/site.config";

export function Testimonials() {
  const testimonials = siteConfig.content.testimonials ?? [];

  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">What customers say</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.author} className="rounded-xl border border-border bg-card p-6">
            {testimonial.rating && (
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            )}
            <blockquote className="mt-3 text-sm text-foreground">&ldquo;{testimonial.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-muted-foreground">
              {testimonial.author}
              {testimonial.role && `, ${testimonial.role}`}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
