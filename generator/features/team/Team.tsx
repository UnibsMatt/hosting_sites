import Image from "next/image";
import { siteConfig } from "@/content/site.config";

export function Team() {
  const team = siteConfig.content.team ?? [];

  return (
    <section id="team" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Meet the team</h2>
      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {team.map((member) => (
          <div key={member.name} className="text-center">
            <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full border border-border">
              {member.photo && <Image src={member.photo} alt={member.name} fill className="object-cover" />}
            </div>
            <p className="mt-3 font-medium text-foreground">{member.name}</p>
            <p className="text-sm text-muted-foreground">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
