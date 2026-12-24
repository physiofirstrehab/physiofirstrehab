import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Treatment } from "@/content/treatments";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const Icon = treatment.icon;
  return (
    <Link
      href={`/treatments/${treatment.slug}`}
      className="flex flex-col rounded-2xl border border-border bg-white p-5 hover:border-accent"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <Icon aria-hidden className="size-5 shrink-0 text-accent" />
          <h3 className="text-lg font-semibold text-primary-dark">{treatment.title}</h3>
        </span>
        <ArrowRight aria-hidden className="size-4 shrink-0 text-accent" />
      </span>
      <span className="mt-2 text-sm leading-6 text-muted-foreground">{treatment.summary}</span>
    </Link>
  );
}
