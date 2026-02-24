// SummaryCards.js — Shows Total, Applied, Shortlisted, Rejected counts

export default function SummaryCards({ total, applied, shortlisted, rejected }) {
  const cards = [
    { cls: "tot", icon: "👥", label: "Total Candidates", value: total,       pct: 100 },
    { cls: "app", icon: "📋", label: "Applied",          value: applied,     pct: Math.round((applied / total) * 100) },
    { cls: "shl", icon: "✅", label: "Shortlisted",      value: shortlisted, pct: Math.round((shortlisted / total) * 100) },
    { cls: "rej", icon: "❌", label: "Rejected",         value: rejected,    pct: Math.round((rejected / total) * 100) },
  ];

  return (
    <div className="summary">
      {cards.map(({ cls, icon, label, value, pct }) => (
        <div className={`scard ${cls}`} key={cls}>
          <div className="scard-top">
            <span className="scard-label">{label}</span>
            <span className="scard-icon">{icon}</span>
          </div>
          <div className="scard-num">{value}</div>
          <div className="scard-bar">
            <div className="scard-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
