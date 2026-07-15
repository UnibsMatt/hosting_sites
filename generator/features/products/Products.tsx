import { siteConfig } from "@/content/site.config";

export function Products() {
  const products = siteConfig.content.products ?? [];

  return (
    <section id="products" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Products</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.name} className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
              {product.price && <span className="font-semibold text-primary">{product.price}</span>}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
