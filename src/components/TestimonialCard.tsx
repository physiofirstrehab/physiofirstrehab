export function TestimonialCard({ name, text }: { name: string; text: string }) {
  return (
    <figure className="card card--muted quote">
      <blockquote>“{text}”</blockquote>
      <figcaption>{name}</figcaption>
    </figure>
  );
}
