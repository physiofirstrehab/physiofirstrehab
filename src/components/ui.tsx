import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-widest ${light ? "text-white/70" : "text-accent"}`}>
      {children}
    </p>
  );
}

// Booking is not wired up yet, so this button does nothing on purpose.
export function BookButton({ light = false, label = "Book now" }: { light?: boolean; label?: string }) {
  return (
    <button
      type="button"
      className={`inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold sm:px-6 ${
        light ? "bg-white text-primary-dark hover:bg-muted" : "bg-primary text-white hover:bg-primary-dark"
      }`}
    >
      {label}
    </button>
  );
}

export function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 ${
        light ? "text-white" : "text-primary"
      }`}
    >
      {children}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}

export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`flex items-center justify-center rounded-2xl border border-border bg-muted p-6 text-center text-sm text-muted-foreground ${className}`}
    >
      {label}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-border bg-muted py-12 sm:py-16">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-primary-dark sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">{intro}</p>}
      </Container>
    </section>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="border-t border-border bg-muted py-10">
      <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-primary-dark">{title}</h2>
          <p className="mt-1 text-muted-foreground">{text}</p>
        </div>
        <BookButton label="Book an appointment" />
      </Container>
    </section>
  );
}
