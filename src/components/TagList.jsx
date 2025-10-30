export default function TagList({ title, items = [], tone = "default" }) {
  if (!items.length) return null;

  return (
    <section className="tag-list">
      <h3>{title}</h3>
      <ul className={`tag-list__items tag-list__items--${tone}`}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
