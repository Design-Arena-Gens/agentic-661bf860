"use client";

import { useMemo } from "react";

export default function Hero({ topCountry }) {
  const highlight = useMemo(() => {
    if (!topCountry) return null;
    const { name, averageSalary, currency, region } = topCountry;
    return {
      name,
      headline: `${currency} ${averageSalary.toLocaleString()} avg`,
      region
    };
  }, [topCountry]);

  return (
    <header className="hero">
      <div className="hero__badge">IIT Delhi · CS · Design</div>
      <h1>Map your highest-value career move.</h1>
      <p>
        Benchmark compensation, migration pathways, and creative crossover demand to decide where an
        IIT Delhi computer science graduate with design chops should work next.
      </p>
      {highlight ? (
        <div className="hero__highlight">
          <span className="hero__label">Top earning potential</span>
          <strong>{highlight.name}</strong>
          <span>{highlight.headline}</span>
          <small>{highlight.region}</small>
        </div>
      ) : null}
    </header>
  );
}
