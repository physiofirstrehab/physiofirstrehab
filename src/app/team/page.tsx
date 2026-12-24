import type { Metadata } from "next";
import { User } from "lucide-react";
import { ArrowLink, Band, PageHero, Section } from "@/components/ui";
import { team, teamIntro } from "@/content/team";

export const metadata: Metadata = { title: "Team" };

export default function Team() {
  return (
    <>
      <PageHero eyebrow="The people behind your care" title="Meet your physiotherapists" intro={teamIntro[0]} />
      <Section>
        <div className="stack">
          <div className="profile-grid">
            {team.map((person, i) => (
              <article key={i} className="profile stack">
                <header className="profile__head">
                  <span className="profile__avatar">
                    <User aria-hidden />
                  </span>
                  <div>
                    <p className="profile__role">{person.role}</p>
                    <h2 className="title-band">{person.name}</h2>
                  </div>
                </header>
                <p className="copy">{person.bio}</p>
                <section className="profile__details">
                  <h3>Qualifications</h3>
                  <p className="copy copy--small">{person.qualifications}</p>
                </section>
              </article>
            ))}
          </div>
          <p className="copy copy--small">{teamIntro[1]}</p>
        </div>
      </Section>
      <Band title="Find the right care for you">
        <ArrowLink href="/treatments">Explore our treatments</ArrowLink>
      </Band>
    </>
  );
}
