import { siteConfig } from "@/content/site.config";

export function Blog() {
  const posts = siteConfig.content.blog ?? [];

  return (
    <section id="blog" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Latest updates</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-xl border border-border bg-card p-6">
            <time className="text-xs text-muted-foreground">{post.date}</time>
            <h3 className="mt-2 text-lg font-semibold text-foreground">{post.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
