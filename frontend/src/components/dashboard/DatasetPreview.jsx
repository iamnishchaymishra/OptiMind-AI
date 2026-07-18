import {
  Table2,
  Database,
  Columns3,
  Activity,
  BadgeCheck,
} from "lucide-react";

export default function DatasetPreview({ analytics }) {
  if (!analytics) return null;

  const preview = analytics.preview || [];

  if (!preview.length) return null;

  const columns = Object.keys(preview[0]);

  const { kpis, health } = analytics;

  return (
    <section className="max-w-7xl mx-auto px-8 pb-14">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-cyan-500/10 p-4">

            <Table2
              className="text-cyan-400"
              size={30}
            />

          </div>

          <div>

            <h2 className="text-3xl font-bold text-white">
              Dataset Preview
            </h2>

            <p className="mt-2 text-slate-400">
              First few records extracted from your uploaded dataset.
            </p>

          </div>

        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2">

          <span className="text-sm text-slate-400">
            Showing
          </span>

          <span className="ml-2 font-semibold text-cyan-400">
            {preview.length}
          </span>

          <span className="ml-1 text-slate-400">
            rows
          </span>

        </div>

      </div>

      {/* Summary */}

      <div className="grid gap-5 md:grid-cols-4 mb-8">

        <SummaryCard
          icon={Database}
          title="Rows"
          value={kpis.rows.toLocaleString()}
        />

        <SummaryCard
          icon={Columns3}
          title="Columns"
          value={kpis.columns}
        />

        <SummaryCard
          icon={Activity}
          title="Health"
          value={`${health.health_score}%`}
        />

        <SummaryCard
          icon={BadgeCheck}
          title="Grade"
          value={health.quality_grade}
        />

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl">

        <div className="overflow-auto max-h-[600px]">

          <table className="min-w-full">

            <thead className="sticky top-0 bg-slate-900 z-10">

              <tr>

                {columns.map((column) => (

                  <th
                    key={column}
                    className="
                      whitespace-nowrap
                      border-b
                      border-slate-800
                      px-6
                      py-4
                      text-left
                      text-sm
                      font-semibold
                      uppercase
                      tracking-wider
                      text-slate-300
                    "
                  >

                    {column}

                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {preview.map((row, rowIndex) => (

                <tr
                  key={rowIndex}
                  className="
                    border-b
                    border-slate-800
                    transition
                    hover:bg-slate-800/30
                  "
                >

                  {columns.map((column) => (

                    <td
                      key={column}
                      className="
                        max-w-xs
                        truncate
                        whitespace-nowrap
                        px-6
                        py-4
                        text-sm
                        text-slate-300
                      "
                    >

                      {row[column]?.toString() || "-"}

                    </td>

                  ))}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

function SummaryCard({
  icon: Icon,
  title,
  value,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-800
        bg-slate-900/70
        p-5
        transition
        hover:border-cyan-500/30
      "
    >

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-400">

            {title}

          </p>

          <h3 className="mt-2 text-3xl font-bold text-white">

            {value}

          </h3>

        </div>

        <div className="rounded-xl bg-cyan-500/10 p-3">

          <Icon
            className="text-cyan-400"
            size={24}
          />

        </div>

      </div>

    </div>
  );
}