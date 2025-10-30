import { useMemo } from "react";

const headers = ["Country", "Compensation", "Visa Ease", "Design Ecosystem", "Quality of Life", "Cost of Living"];

const tone = (value) => {
  if (value >= 9) return "high";
  if (value >= 7) return "mid";
  return "low";
};

export default function ComparisonTable({ countries }) {
  const sorted = useMemo(() => {
    return [...countries].sort((a, b) => {
      const aScore = Object.values(a.scorecard).reduce((sum, val) => sum + val, 0);
      const bScore = Object.values(b.scorecard).reduce((sum, val) => sum + val, 0);
      return bScore - aScore;
    });
  }, [countries]);

  return (
    <section className="comparison">
      <h2>Scorecard comparison</h2>
      <div className="comparison__table">
        <div className="comparison__row comparison__row--head">
          {headers.map((header) => (
            <span key={header}>{header}</span>
          ))}
        </div>
        {sorted.map((country) => (
          <div key={country.name} className="comparison__row">
            <span>{country.name}</span>
            <span className={`comparison__score comparison__score--${tone(country.scorecard.compensation)}`}>
              {country.scorecard.compensation}
            </span>
            <span className={`comparison__score comparison__score--${tone(country.scorecard.visaEase)}`}>
              {country.scorecard.visaEase}
            </span>
            <span className={`comparison__score comparison__score--${tone(country.scorecard.designEcosystem)}`}>
              {country.scorecard.designEcosystem}
            </span>
            <span className={`comparison__score comparison__score--${tone(country.scorecard.qualityOfLife)}`}>
              {country.scorecard.qualityOfLife}
            </span>
            <span className={`comparison__score comparison__score--${tone(country.scorecard.costOfLiving)}`}>
              {country.scorecard.costOfLiving}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
