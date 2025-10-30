const phases = [
  {
    title: "Short-Term (0-6 months)",
    actions: [
      "Target remote-first US roles; leverage IIT alumni for referrals into AI infra, quant, or product design-engineer hybrids.",
      "Compile portfolio blending systems projects with polished UI/UX case studies to stand out for full-stack product roles.",
      "Build public signal: publish design systems or AI tooling breakdowns on LinkedIn/Twitter to attract global recruiters."
    ]
  },
  {
    title: "Mid-Term (6-18 months)",
    actions: [
      "Evaluate Singapore or Dubai for quick visa + tax-efficient earnings while keeping optionality for US moves.",
      "Pursue Canadian Express Entry profile in parallel to secure PR safety net.",
      "Invest in leadership skills (product strategy, stakeholder management) to qualify for EM or Staff IC compensation bands."
    ]
  },
  {
    title: "Long-Term (18+ months)",
    actions: [
      "Prepare O-1/EB-2 NIW dossier with publications, patents, or impact metrics for US permanent residency.",
      "Consider Zurich or Amsterdam transitions once equity has vested for higher net worth preservation.",
      "Diversify income via consulting in design/brand systems for premium clients, using UAE/Singapore as tax havens if resident."
    ]
  }
];

export default function StrategyPlaybook() {
  return (
    <section className="playbook">
      <header>
        <h2>Execution playbook</h2>
        <p>Phase your moves to maximize comp while de-risking immigration and lifestyle goals.</p>
      </header>
      <div className="playbook__grid">
        {phases.map((phase) => (
          <article key={phase.title} className="playbook__card">
            <h3>{phase.title}</h3>
            <ul>
              {phase.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
