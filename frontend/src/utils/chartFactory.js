import { COLORS } from "../config/colors";

export function createChart(type, chart) {
  switch (type) {
    case "bar":
      return [
        {
          x: chart.labels,
          y: chart.values,
          type: "bar",

          marker: {
            color: COLORS.primary,
          },
        },
      ];

    case "histogram":
      return [
        {
          x: chart.values,

          type: "histogram",

          marker: {
            color: COLORS.primary,
          },
        },
      ];

    case "line":
      return [
        {
          x: chart.labels,

          y: chart.values,

          mode: "lines+markers",

          type: "scatter",

          line: {
            color: COLORS.primary,
            width: 3,
          },
        },
      ];

    case "pie":
      return [
        {
          labels: chart.labels,

          values: chart.values,

          type: "pie",

          hole: 0.45,
        },
      ];

    case "scatter":
      return [
        {
          x: chart.x,

          y: chart.y,

          mode: "markers",

          type: "scatter",

          marker: {
            size: 10,
            color: COLORS.primary,
          },
        },
      ];

    case "heatmap":
      return [
        {
          z: chart.values,

          x: chart.x,

          y: chart.y,

          type: "heatmap",

          colorscale: "Viridis",
        },
      ];

    default:
      return [];
  }
}