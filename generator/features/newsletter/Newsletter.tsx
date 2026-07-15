"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";

/** Front-end only placeholder — wire up to an email provider when ready (see README "Future Extensions"). */
export function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <section id="newsletter" className="mx-auto max-w-3xl px-4 py-20">
      <div className="rounded-2xl border border-border bg-card p-10 text-center">
        <Mail className="mx-auto h-8 w-8 text-primary" />
        <h2 className="mt-4 text-2xl font-bold text-foreground">Stay in the loop</h2>
        <p className="mt-2 text-muted-foreground">Subscribe for occasional updates — no spam.</p>
        {subscribed ? (
          <p className="mt-6 text-sm font-medium text-primary">Thanks for subscribing!</p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-md gap-2">
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="shrink-0 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
