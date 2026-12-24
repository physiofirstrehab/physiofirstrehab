export function TestimonialCard({ name, text }: { name: string; text: string }) {
  return (
    <figure className="flex flex-col rounded-2xl border border-border bg-white p-6">
      <blockquote className="flex-1 border-l-2 border-accent pl-4 leading-7 text-foreground">“{text}”</blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-primary-dark">{name}</figcaption>
    </figure>
  );
}
