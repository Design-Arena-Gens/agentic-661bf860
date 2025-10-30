export default function ScoreBadge({ label, value, tone = "neutral" }) {
  return (
    <span className={`score-badge score-badge--${tone}`}>
      <span className="score-badge__label">{label}</span>
      <span className="score-badge__value">{value}</span>
    </span>
  );
}
