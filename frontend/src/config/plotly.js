import { COLORS } from "./colors";
import {
  DEFAULT_MARGIN,
  DEFAULT_FONT,
} from "./constants";

export const defaultPlotLayout = {
  paper_bgcolor: COLORS.transparent,

  plot_bgcolor: COLORS.transparent,

  font: {
    color: COLORS.text,
    family: DEFAULT_FONT,
  },

  margin: DEFAULT_MARGIN,

  autosize: true,

  xaxis: {
    gridcolor: COLORS.grid,
    zeroline: false,
    tickangle: -20,
  },

  yaxis: {
    gridcolor: COLORS.grid,
    zeroline: false,
  },
};

export const defaultPlotConfig = {
  responsive: true,

  displaylogo: false,

  modeBarButtonsToRemove: [
    "select2d",
    "lasso2d",
    "toggleSpikelines",
    "hoverCompareCartesian",
  ],
};