// candlestick.js
// The ONLY file that talks directly to the TradingView Lightweight
// Charts library. trade.js calls functions from here, it never touches
// LightweightCharts directly itself.

export const createCandlestickChart = (container) => {
  const chart = LightweightCharts.createChart(container, {
    width: container.clientWidth,
    height: container.clientHeight,

    layout: {
      background: { color: "transparent" },
      textColor: "#9AA3B5",
    },

    grid: {
      vertLines: { color: "#262E3E" },
      horzLines: { color: "#262E3E" },
    },

    timeScale: {
      borderColor: "#262E3E",
    },
  });

  const series = chart.addSeries(LightweightCharts.CandlestickSeries, {
    upColor: "#2FBF71",
    downColor: "#E1483D",
    borderVisible: false,
    wickUpColor: "#2FBF71",
    wickDownColor: "#E1483D",
  });

  return { chart, series };
};

export const setChartData = (series, candles) => {
  if (!candles || candles.length === 0) {
    return;
  }

  series.setData(candles);
};

export const destroyChart = (chart) => {
  if (!chart) {
    return;
  }

  chart.remove();
};

// Creates the markers primitive for a series, used to mark where buy/sell
// trades happened on the chart. A NEW series needs its own markers
// primitive, you can't reuse one from a series that's been destroyed.
export const createTradeMarkers = (series) => {
  return LightweightCharts.createSeriesMarkers(series, []);
};
