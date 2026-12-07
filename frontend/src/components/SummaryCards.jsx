function SummaryCards({ summary, complexity, security }) {
  const cards = [
    { label: "Lines of code", value: summary.total_lines },
    { label: "Functions", value: summary.function_count },
    { label: "Classes", value: summary.class_count },
    {
      label: "Avg. complexity",
      value: complexity.average ?? "N/A",
      note: complexity.average_rank ? `Rank ${complexity.average_rank}` : "",
    },
    {
      label: "Maintainability",
      value: complexity.maintainability_index ?? "N/A",
      note: complexity.maintainability_rank
        ? `Rank ${complexity.maintainability_rank}`
        : "",
    },
    {
      label: "Security issues",
      value: security.issue_count,
      note: `${security.by_severity.HIGH} high`,
      danger: security.by_severity.HIGH > 0,
    },
  ];

  return (
    <div className="cards">
      {cards.map((card) => (
        <div className="card" key={card.label}>
          <div className="card-label">{card.label}</div>
          <div className={card.danger ? "card-value danger" : "card-value"}>
            {card.value}
          </div>
          <div className="card-note">{card.note || "\u00A0"}</div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;