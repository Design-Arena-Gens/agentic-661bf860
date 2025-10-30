"use client";

import { useMemo, useState } from "react";
import Hero from "@/components/Hero";
import PreferenceControls from "@/components/PreferenceControls";
import RankingList from "@/components/RankingList";
import OpportunityCard from "@/components/OpportunityCard";
import ComparisonTable from "@/components/ComparisonTable";
import StrategyPlaybook from "@/components/StrategyPlaybook";
import { countryProfiles } from "@/data/countryProfiles";

const DEFAULT_WEIGHTS = {
  compensation: 9,
  visaEase: 7,
  designEcosystem: 6,
  qualityOfLife: 6,
  costOfLiving: 4
};

export default function HomePage() {
  const [weights, setWeights] = useState(DEFAULT_WEIGHTS);

  const topCountry = useMemo(() => {
    return [...countryProfiles].sort((a, b) => b.averageSalary - a.averageSalary)[0];
  }, []);

  const handleWeightChange = (key, value) => {
    setWeights((current) => ({
      ...current,
      [key]: value
    }));
  };

  return (
    <main className="page">
      <Hero topCountry={topCountry} />
      <PreferenceControls weights={weights} onChange={handleWeightChange} />
      <section className="layout">
        <RankingList countries={countryProfiles} weights={weights} />
        <ComparisonTable countries={countryProfiles} />
      </section>
      <section className="grid">
        {countryProfiles.map((country) => (
          <OpportunityCard key={country.name} country={country} />
        ))}
      </section>
      <StrategyPlaybook />
    </main>
  );
}
