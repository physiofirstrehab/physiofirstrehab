import type { Metadata } from "next";
import { User } from "lucide-react";
import { ArrowLink, Container, PageHero } from "@/components/ui";
import { team, teamIntro } from "@/content/team";

export const metadata: Metadata = { title: "Team" };

export default function Team() {
  return (
    <>
      <PageHero eyebrow="The people behind your care" title="Meet your physiotherapists" intro={teamIntro[0]} />
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid border-t border-border md:grid-cols-2 md:divide-x md:divide-border">
            {team.map((person, i) => (
              <article key={i} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center rounded-full border border-border bg-muted">
                    <User aria-hidden className="size-6 text-muted-foreground" />
                  </span>
                  <div>
                    <p className="text-sm text-accent">{person.role}</p>
                    <h2 className="text-2xl font-semibold text-primary-dark">{person.name}</h2>
                  </div>
                </div>
                <p className="mt-5 leading-7 text-muted-foreground">{person.bio}</p>
                <h3 className="mt-6 border-t border-border pt-4 text-sm font-semibold">Qualifications</h3>
                <p className="mt-1 text-sm text-muted-foreground">{person.qualifications}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground">{teamIntro[1]}</p>
        </Container>
      </section>
      <section className="border-t border-border bg-muted py-10">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-semibold text-primary-dark">Find the right care for you</h2>
          <ArrowLink href="/treatments">Explore our treatments</ArrowLink>
        </Container>
      </section>
    </>
  );
}
