"use client";

import { useMemo } from "react";

const normalize = (value, max = 10) => value / max;

export default function RankingList({ countries, weights }) {
  const ranked = useMemo(() => {
    return [...countries]
      .map((country) => {
        const { scorecard } = country;
        const score =
          normalize(scorecard.compensation) * weights.compensation +
          normalize(scorecard.visaEase) * weights.visaEase +
          normalize(scorecard.designEcosystem) * weights.designEcosystem +
          normalize(scorecard.qualityOfLife) * weights.qualityOfLife +
          normalize(scorecard.costOfLiving) * weights.costOfLiving;

        return {
          ...country,
          aggregateScore: Number(score.toFixed(2))
        };
      })
      .sort((a, b) => b.aggregateScore - a.aggregateScore);
  }, [countries, weights]);

  return (
    <section className="ranking">
      <h2>Dynamic ranking</h2>
      <ol>
        {ranked.map((country) => (
          <li key={country.name}>
            <div className="ranking__item">
              <div>
                <strong>{country.name}</strong>
                <span className="ranking__meta">
                  {country.currency} {country.averageSalary.toLocaleString()} avg · {country.region}
                </span>
              </div>
              <span className="ranking__score">{country.aggregateScore}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
