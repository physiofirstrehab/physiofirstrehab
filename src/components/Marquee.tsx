// A strip of logo cards that scrolls sideways and loops. The list is rendered twice,
// so sliding it by half its width lands on an identical frame.
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee">
      <ul className="marquee__track">
        {[...items, ...items].map((name, i) => (
          <li key={i} className="logo-card" aria-hidden={i >= items.length}>
            <span className="logo-card__image">Logo</span>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
