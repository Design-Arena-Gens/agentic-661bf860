import ScoreBadge from "./ScoreBadge";
import TagList from "./TagList";

const badgeTone = (value) => {
  if (value >= 9) return "elite";
  if (value >= 7) return "strong";
  if (value >= 5) return "solid";
  return "caution";
};

export default function OpportunityCard({ country }) {
  const {
    name,
    averageSalary,
    salaryRange,
    currency,
    region,
    techLandscape,
    visaEase,
    graphicDesignDemand,
    taxRate,
    costOfLivingIndex,
    qualityOfLife,
    standoutCities,
    extraNotes,
    scorecard
  } = country;

  const salaries = `${currency} ${averageSalary.toLocaleString()} avg · ${salaryRange}`;

  return (
    <article className="country-card">
      <header className="country-card__header">
        <div>
          <h2>{name}</h2>
          <p className="country-card__region">{region}</p>
        </div>
        <div className="country-card__salary">{salaries}</div>
      </header>

      <section className="country-card__score">
        <ScoreBadge label="Comp" value={scorecard.compensation} tone={badgeTone(scorecard.compensation)} />
        <ScoreBadge label="Visa" value={scorecard.visaEase} tone={badgeTone(scorecard.visaEase)} />
        <ScoreBadge label="Design" value={scorecard.designEcosystem} tone={badgeTone(scorecard.designEcosystem)} />
        <ScoreBadge label="QoL" value={scorecard.qualityOfLife} tone={badgeTone(scorecard.qualityOfLife)} />
        <ScoreBadge label="CoL" value={scorecard.costOfLiving} tone={badgeTone(scorecard.costOfLiving)} />
      </section>

      <section className="country-card__body">
        <p><strong>Tech scene:</strong> {techLandscape}</p>
        <p><strong>Visa & residency:</strong> {visaEase}</p>
        <p><strong>Design crossover:</strong> {graphicDesignDemand}</p>
        <p><strong>Tax & take-home:</strong> {taxRate}</p>
        <p><strong>Quality of life:</strong> {qualityOfLife}</p>
        <p><strong>Cost of living index:</strong> {costOfLivingIndex}</p>
      </section>

      <TagList title="High leverage cities" items={standoutCities} tone="city" />
      <TagList title="Strategic notes" items={extraNotes} tone="note" />
    </article>
  );
}
