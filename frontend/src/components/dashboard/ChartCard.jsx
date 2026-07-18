import Plot from "react-plotly.js";
import {
  BarChart3,
  PieChart,
  Activity,
  TrendingUp,
} from "lucide-react";

export default function ChartCard({
  title,
  subtitle,
  chart,
  type,
}) {
  const chartIcons = {
    bar: BarChart3,
    histogram: Activity,
    line: TrendingUp,
    pie: PieChart,
    scatter: Activity,
    heatmap: Activity,
  };

  const Icon = chartIcons[type] || BarChart3;

  if (!chart) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-slate-800
          bg-slate-900/70
          backdrop-blur-xl
          p-6
        "
      >
        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-cyan-500/10 p-3">
            <Icon
              size={22}
              className="text-cyan-400"
            />
          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              {title}
            </h3>

            <p className="text-sm text-slate-400">
              {subtitle}
            </p>

          </div>

        </div>

        <div className="flex h-80 flex-col items-center justify-center text-slate-500">

          <BarChart3
            size={42}
            className="mb-4 opacity-40"
          />

          <p>No visualization available.</p>

        </div>

      </div>
    );
  }

  let plotData = [];

  switch (type) {
    case "bar":
      plotData = [
        {
          x: chart.labels,
          y: chart.values,
          type: "bar",
          marker: {
            color: "#06b6d4",
          },
        },
      ];
      break;

    case "histogram":
      plotData = [
        {
          x: chart.values,
          type: "histogram",
          marker: {
            color: "#06b6d4",
          },
        },
      ];
      break;

    case "line":
      plotData = [
        {
          x: chart.labels,
          y: chart.values,
          type: "scatter",
          mode: "lines+markers",
          line: {
            color: "#06b6d4",
            width: 3,
          },
        },
      ];
      break;

    case "pie":
      plotData = [
        {
          labels: chart.labels,
          values: chart.values,
          type: "pie",
          hole: 0.45,
        },
      ];
      break;

    case "scatter":
      plotData = [
        {
          x: chart.x,
          y: chart.y,
          mode: "markers",
          type: "scatter",
          marker: {
            color: "#06b6d4",
            size: 10,
          },
        },
      ];
      break;

    case "heatmap":
      plotData = [
        {
          z: chart.values,
          x: chart.x,
          y: chart.y,
          type: "heatmap",
          colorscale: "Viridis",
        },
      ];
      break;

    default:
      plotData = [];
  }

  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-800
        bg-slate-900/70
        backdrop-blur-xl
        p-6
        transition-all
        duration-300
        hover:border-cyan-500/30
      "
    >
      {/* Header */}

      <div className="mb-5 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-cyan-500/10 p-3">

            <Icon
              size={22}
              className="text-cyan-400"
            />

          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              {title}
            </h3>

            <p className="text-sm text-slate-400">
              {subtitle}
            </p>

          </div>

        </div>

        <span
          className="
            rounded-full
            border
            border-slate-700
            px-3
            py-1
            text-xs
            uppercase
            tracking-wider
            text-slate-400
          "
        >
          {type}
        </span>

      </div>

      {/* Chart */}

      <Plot
        data={plotData}
        layout={{
          paper_bgcolor: "rgba(0,0,0,0)",
          plot_bgcolor: "rgba(0,0,0,0)",

          font: {
            color: "#CBD5E1",
            family: "Inter",
          },

          margin: {
            t: 20,
            l: 50,
            r: 20,
            b: 60,
          },

          autosize: true,

          xaxis: {
            gridcolor: "#1e293b",
            zeroline: false,
            tickangle: -20,
          },

          yaxis: {
            gridcolor: "#1e293b",
            zeroline: false,
          },
        }}
        config={{
          responsive: true,

          displaylogo: false,

          modeBarButtonsToRemove: [
            "select2d",
            "lasso2d",
            "toggleSpikelines",
            "hoverCompareCartesian",
          ],

          toImageButtonOptions: {
            filename: title,
            format: "png",
            scale: 2,
          },
        }}
        useResizeHandler
        style={{
          width: "100%",
          height: "360px",
        }}
      />

    </div>
  );
}