import {
  BarChart3,
  Activity,
  Database,
} from "lucide-react";

import ChartCard from "./ChartCard";

export default function AnalyticsWorkspace({ analytics }) {
  if (!analytics) return null;

  const charts = analytics.charts || {};

  const chartList = [];

  if (charts.category_distribution) {
    chartList.push({
      key: "category",
      title: "Category Distribution",
      subtitle: `Top values from "${charts.category_distribution.column}"`,
      chart: charts.category_distribution,
      type: "bar",
    });
  }

  if (charts.numeric_distribution) {
    chartList.push({
      key: "numeric",
      title: "Numeric Distribution",
      subtitle: `Distribution of "${charts.numeric_distribution.column}"`,
      chart: charts.numeric_distribution,
      type: "histogram",
    });
  }

  if (analytics.profile?.schema) {
    chartList.push({
      key: "missing",
      title: "Missing Values Analysis",
      subtitle: "Missing values detected across dataset columns.",
      chart: {
        labels: analytics.profile.schema.map((c) => c.name),
        values: analytics.profile.schema.map((c) => c.missing),
      },
      type: "bar",
    });
  }

  return (
    <section className="max-w-7xl mx-auto px-8 pb-14">

      {/* Header */}

      <div className="mb-10 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-cyan-500/10 p-4">

            <BarChart3
              className="text-cyan-400"
              size={30}
            />

          </div>

          <div>

            <h2 className="text-3xl font-bold text-white">
              Analytics Workspace
            </h2>

            <p className="mt-2 text-slate-400">
              Interactive visual analytics generated from your dataset.
            </p>

          </div>

        </div>

        <div className="hidden md:flex items-center gap-6 text-sm">

          <div className="flex items-center gap-2 text-slate-400">

            <Database size={18} />

            {analytics.kpis.rows.toLocaleString()} Rows

          </div>

          <div className="flex items-center gap-2 text-slate-400">

            <Activity size={18} />

            {analytics.health.health_score}% Health

          </div>

        </div>

      </div>

      {chartList.length === 0 ? (

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center">

          <h3 className="text-xl font-semibold text-white">
            No Charts Available
          </h3>

          <p className="mt-3 text-slate-400">
            The uploaded dataset doesn't contain enough information to generate visualizations.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {chartList.map((item) => (

            <div
              key={item.key}
              id={`${item.key}-chart`}
              className="h-full"
            >

              <ChartCard
                title={item.title}
                subtitle={item.subtitle}
                chart={item.chart}
                type={item.type}
              />

            </div>

          ))}

        </div>

      )}

    </section>
  );
}