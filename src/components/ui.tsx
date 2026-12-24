import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Tone = "muted" | "dark";

// A page section with the standard width and spacing. "band" is the short version.
export function Section({
  tone,
  band,
  id,
  children,
}: {
  tone?: Tone;
  band?: boolean;
  id?: string;
  children: ReactNode;
}) {
  const classes = ["section", tone && `section--${tone}`, band && "section--band"].filter(Boolean).join(" ");
  return (
    <section id={id} className={classes}>
      <div className="wrap">{children}</div>
    </section>
  );
}

// Booking is not built yet, so this goes to the under construction page.
export function BookButton({ label = "Book now" }: { label?: string }) {
  return (
    <Link href="/under-construction" className="btn">
      {label}
    </Link>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="arrow-link">
      {children}
      <ArrowRight aria-hidden />
    </Link>
  );
}

export function Placeholder({ label, wide }: { label: string; wide?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={wide ? "image-placeholder image-placeholder--wide" : "image-placeholder"}
    >
      {label}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Section tone="muted">
      <div className="stack">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="title-page">{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </Section>
  );
}

// Eyebrow and heading above a section's content, with an optional link on the right.
export function SectionHeader({ eyebrow, title, link }: { eyebrow: string; title: string; link?: ReactNode }) {
  return (
    <header className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <div className="row row--end">
        <h2 className="title-section">{title}</h2>
        {link}
      </div>
    </header>
  );
}

// Short strip with a heading on the left and one action on the right.
export function Band({
  tone = "muted",
  eyebrow,
  title,
  text,
  centred,
  children,
}: {
  tone?: Tone | "plain";
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  centred?: boolean;
  children: ReactNode;
}) {
  return (
    <Section tone={tone === "plain" ? undefined : tone} band>
      <div className={centred ? "row row--centred" : "row"}>
        <div className={eyebrow ? "stack stack--tight accent-rule" : "stack stack--tight"}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="title-band">{title}</h2>
          {text && <p className="copy">{text}</p>}
        </div>
        {children}
      </div>
    </Section>
  );
}

export function BookingBand({ title = "Book Appointment", text = "You can refer yourself i.e. you do not need a doctor to refer you to us." }) {
  return (
    <Band title={title} text={text}>
      <BookButton label="Book Appointment" />
    </Band>
  );
}
