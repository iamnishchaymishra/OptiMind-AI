import {
  Database,
  Columns3,
  Activity,
  ShieldCheck,
} from "lucide-react";

import KPICard from "./KPICard";

export default function KPIGrid({ analytics }) {
  const placeholderCards = [
    {
      title: "Rows",
      value: "--",
      change: "Upload a dataset",
      icon: Database,
    },
    {
      title: "Columns",
      value: "--",
      change: "Waiting for analysis",
      icon: Columns3,
    },
    {
      title: "Health Score",
      value: "--",
      change: "Dataset Quality",
      icon: Activity,
    },
    {
      title: "Confidence",
      value: "--",
      change: "AI Readiness",
      icon: ShieldCheck,
    },
  ];

  if (!analytics) {
    return (
      <section className="max-w-7xl mx-auto px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {placeholderCards.map((card) => (
            <KPICard
              key={card.title}
              title={card.title}
              value={card.value}
              change={card.change}
              icon={card.icon}
            />
          ))}
        </div>
      </section>
    );
  }

  const kpis = analytics.kpis;

  const cards = [
    {
      title: "Rows",
      value: kpis.rows.toLocaleString(),
      change: "Records Processed",
      icon: Database,
    },
    {
      title: "Columns",
      value: kpis.columns,
      change: "Features Identified",
      icon: Columns3,
    },
    {
      title: "Health Score",
      value: `${kpis.health_score}%`,
      change: `Grade ${kpis.quality_grade}`,
      icon: Activity,
    },
    {
      title: "Confidence",
      value: `${kpis.confidence_score}%`,
      change: "AI Analysis Ready",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 pb-14">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card) => (
          <KPICard
            key={card.title}
            title={card.title}
            value={card.value}
            change={card.change}
            icon={card.icon}
          />
        ))}
      </div>
    </section>
  );
}