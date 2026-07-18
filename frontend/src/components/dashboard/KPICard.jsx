import { TrendingUp } from "lucide-react";

export default function KPICard({
  title,
  value,
  change,
  icon: Icon = TrendingUp,
}) {
  const numericValue = parseInt(String(value).replace("%", ""));

  const isPercentage =
    !Number.isNaN(numericValue) &&
    (title === "Health Score" || title === "Confidence");

  const progressColor =
    numericValue >= 90
      ? "bg-emerald-500"
      : numericValue >= 70
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-slate-800
        bg-slate-900/70
        backdrop-blur-xl
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-500/40
        hover:shadow-[0_0_35px_rgba(6,182,212,0.15)]
      "
    >
      {/* Decorative Glow */}
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-300 group-hover:bg-cyan-500/20" />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium tracking-wide text-slate-400 uppercase">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
            {value}
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            {change}
          </p>

          {isPercentage && (
            <div className="mt-5">
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${progressColor}`}
                  style={{
                    width: `${numericValue}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div
          className="
            rounded-2xl
            border
            border-cyan-500/20
            bg-cyan-500/10
            p-3
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:bg-cyan-500/20
          "
        >
          <Icon
            size={28}
            className="text-cyan-400"
          />
        </div>
      </div>
    </div>
  );
}