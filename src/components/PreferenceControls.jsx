"use client";

import { useMemo } from "react";

const sliders = [
  { key: "compensation", label: "Maximize salary", hint: "Bias toward top-tier cash & equity packages." },
  { key: "visaEase", label: "Immigration ease", hint: "Prefer countries with faster residency pathways." },
  { key: "designEcosystem", label: "Design-friendly market", hint: "Optimize for roles mixing engineering & design." },
  { key: "qualityOfLife", label: "Lifestyle balance", hint: "Prioritize healthcare, safety, work-life harmony." },
  { key: "costOfLiving", label: "Lower living costs", hint: "Favor higher take-home vs expenses." }
];

export default function PreferenceControls({ weights, onChange }) {
  const normalized = useMemo(() => {
    const total = Object.values(weights).reduce((sum, val) => sum + val, 0);
    return Object.fromEntries(Object.entries(weights).map(([key, value]) => [key, ((value / total) * 100).toFixed(0)]));
  }, [weights]);

  return (
    <section className="preferences">
      <header>
        <h2>Personalize priorities</h2>
        <p>Adjust weights to instantly reorder country rankings.</p>
      </header>
      <div className="preferences__grid">
        {sliders.map((slider) => (
          <label key={slider.key} className="preferences__control">
            <div className="preferences__meta">
              <span>{slider.label}</span>
              <span className="preferences__percent">{normalized[slider.key]}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={weights[slider.key]}
              onChange={(event) => onChange(slider.key, Number(event.target.value))}
            />
            <p>{slider.hint}</p>
          </label>
        ))}
      </div>
    </section>
  );
}
