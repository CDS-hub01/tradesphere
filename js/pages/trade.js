// trade.js
// Page controller for trade.html. Reads the selected asset from the URL,
// loads its live price and chart data, renders the candlestick chart,
// handles placing buy/sell orders via two direct action buttons (no
// tab-switching step), and lets the user search and switch to a
// different asset without leaving the page. Also marks real past
// trades directly on the chart, derived from actual transaction history.

import { fetchCryptoPrice, fetchCryptoOHLC } from "../api/coingecko.js";
import { fetchQuote, fetchTimeSeries } from "../api/twelvedata.js";
import { buyAsset, sellAsset, getPortfolio } from "../state/portfolio.js";
import { requireAuth } from "../state/auth.js";
import {
  createCandlestickChart,
  setChartData,
  destroyChart,
  createTradeMarkers,
} from "../charts/candlestick.js";
import { formatCurrency, formatPercent, debounce } from "../utils.js";
import { showToast } from "../ui/toast.js";

const COINGECKO_DAYS_MAP = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
  "3M": 90,
  "1Y": 365,
  ALL: "max",
};

const TWELVEDATA_RANGE_MAP = {
  "1D": { interval: "5min", outputSize: 78 },
  "1W": { interval: "1h", outputSize: 35 },
  "1M": { interval: "1day", outputSize: 30 },
  "3M": { interval: "1day", outputSize: 90 },
  "1Y": { interval: "1week", outputSize: 52 },
  ALL: { interval: "1month", outputSize: 120 },
};

const SEARCHABLE_ASSETS = [
  { symbol: "AAPL", name: "Apple Inc.", assetClass: "stocks" },
  { symbol: "MSFT", name: "Microsoft Corp.", assetClass: "stocks" },
  { symbol: "GOOGL", name: "Alphabet Inc.", assetClass: "stocks" },
  { symbol: "AMZN", name: "Amazon.com Inc.", assetClass: "stocks" },
  { symbol: "TSLA", name: "Tesla Inc.", assetClass: "stocks" },
  { symbol: "NVDA", name: "NVIDIA Corp.", assetClass: "stocks" },
  { symbol: "EUR/USD", name: "Euro / US Dollar", assetClass: "forex" },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", assetClass: "forex" },
  { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", assetClass: "forex" },
  {
    symbol: "AUD/USD",
    name: "Australian Dollar / US Dollar",
    assetClass: "forex",
  },
  {
    symbol: "USD/CAD",
    name: "US Dollar / Canadian Dollar",
    assetClass: "forex",
  },
  { symbol: "USD/CHF", name: "US Dollar / Swiss Franc", assetClass: "forex" },
  {
    symbol: "BTC",
    name: "Bitcoin",
    assetClass: "crypto",
    coingeckoId: "bitcoin",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    assetClass: "crypto",
    coingeckoId: "ethereum",
  },
  {
    symbol: "SOL",
    name: "Solana",
    assetClass: "crypto",
    coingeckoId: "solana",
  },
  {
    symbol: "DOGE",
    name: "Dogecoin",
    assetClass: "crypto",
    coingeckoId: "dogecoin",
  },
  {
    symbol: "ADA",
    name: "Cardano",
    assetClass: "crypto",
    coingeckoId: "cardano",
  },
];

let currentAsset = null;
let currentQuote = null;
let currentRange = "1M";
let chartInstance = null;
let chartSeries = null;
let tradeMarkers = null;

export const getAssetFromURL = () => {
  const params = new URLSearchParams(window.location.search);

  return {
    symbol: params.get("symbol") || "AAPL",
    assetClass: params.get("class") || "stocks",
    coingeckoId: params.get("coingeckoId") || null,
  };
};

const loadAssetData = async (asset) => {
  if (asset.assetClass === "crypto") {
    const coingeckoId = asset.coingeckoId || asset.symbol.toLowerCase();
    const days = COINGECKO_DAYS_MAP[currentRange];

    const [quote, candles] = await Promise.all([
      fetchCryptoPrice(coingeckoId),
      fetchCryptoOHLC(coingeckoId, days),
    ]);

    return {
      quote: quote ? { ...quote, name: asset.symbol } : null,
      candles,
    };
  }

  const { interval, outputSize } = TWELVEDATA_RANGE_MAP[currentRange];

  const [quote, candles] = await Promise.all([
    fetchQuote(asset.symbol),
    fetchTimeSeries(asset.symbol, interval, outputSize),
  ]);

  return { quote, candles };
};

const updatePriceDisplay = (quote) => {
  if (!quote) {
    return;
  }

  currentQuote = quote;

  const priceEl = document.querySelector(".asset-price");
  const changeEl = document.querySelector(".asset-price-change");

  if (priceEl) {
    priceEl.textContent = formatCurrency(quote.price);
  }

  if (changeEl) {
    changeEl.textContent = formatPercent(quote.change24h);
    changeEl.classList.toggle("is-up", quote.change24h >= 0);
    changeEl.classList.toggle("is-down", quote.change24h < 0);
  }

  updateOrderSummary();
};

const updateOrderSummary = () => {
  const quantityInput = document.getElementById("order-quantity");
  const summaryValues = document.querySelectorAll(".order-summary__row .mono");

  if (!quantityInput || summaryValues.length < 2 || !currentQuote) {
    return;
  }

  const quantity = parseFloat(quantityInput.value) || 0;
  const total = quantity * currentQuote.price;

  summaryValues[0].textContent = formatCurrency(currentQuote.price);
  summaryValues[1].textContent = formatCurrency(total);
};

const updateBalanceDisplay = (portfolio) => {
  const balanceEl = document.querySelector(".order-balance .mono");

  if (balanceEl) {
    balanceEl.textContent = formatCurrency(portfolio.cashBalance);
  }
};

const buildMarkersForSymbol = (symbol) => {
  const portfolio = getPortfolio();

  return portfolio.transactions
    .filter((transaction) => transaction.symbol === symbol)
    .map((transaction) => ({
      time: Math.floor(new Date(transaction.date).getTime() / 1000),
      position: transaction.type === "buy" ? "belowBar" : "aboveBar",
      color: transaction.type === "buy" ? "#2FBF71" : "#E1483D",
      shape: transaction.type === "buy" ? "arrowUp" : "arrowDown",
      text: transaction.type.toUpperCase(),
    }));
};

const refreshTradeMarkers = () => {
  if (!tradeMarkers || !currentAsset) {
    return;
  }

  tradeMarkers.setMarkers(buildMarkersForSymbol(currentAsset.symbol));
};

// Adjusts the quantity field by the stepper buttons, never below 0.
const adjustQuantity = (delta) => {
  const quantityInput = document.getElementById("order-quantity");

  if (!quantityInput) {
    return;
  }

  const currentValue = parseFloat(quantityInput.value) || 0;
  const newValue = Math.max(0, currentValue + delta);

  quantityInput.value = newValue;
  updateOrderSummary();
};

const initQuantityStepper = () => {
  const decreaseBtn = document.getElementById("quantity-decrease");
  const increaseBtn = document.getElementById("quantity-increase");
  const quantityInput = document.getElementById("order-quantity");

  if (decreaseBtn) {
    decreaseBtn.addEventListener("click", () => adjustQuantity(-1));
  }

  if (increaseBtn) {
    increaseBtn.addEventListener("click", () => adjustQuantity(1));
  }

  if (quantityInput) {
    quantityInput.addEventListener("input", updateOrderSummary);
  }
};

// Places an order directly, no tab-selection step first. "side" is
// passed in explicitly by whichever button was actually clicked.
const placeOrder = (side) => {
  const quantityInput = document.getElementById("order-quantity");
  const quantity = parseFloat(quantityInput.value);

  if (!quantity || quantity <= 0 || !currentQuote) {
    showToast("Enter a valid quantity.", "error");
    return;
  }

  const orderData = {
    symbol: currentAsset.symbol,
    name: currentQuote.name || currentAsset.symbol,
    assetClass: currentAsset.assetClass,
    quantity,
    price: currentQuote.price,
  };

  const result = side === "buy" ? buyAsset(orderData) : sellAsset(orderData);

  if (!result.success) {
    showToast(result.message, "error");
    return;
  }

  showToast(
    `Order placed: ${side.toUpperCase()} ${quantity} ${currentAsset.symbol}`,
    "success",
  );

  quantityInput.value = 0;
  updateOrderSummary();
  updateBalanceDisplay(result.portfolio);
  refreshTradeMarkers();
};

const initOrderButtons = () => {
  const buyBtn = document.getElementById("buy-btn");
  const sellBtn = document.getElementById("sell-btn");

  if (buyBtn) {
    buyBtn.addEventListener("click", () => placeOrder("buy"));
  }

  if (sellBtn) {
    sellBtn.addEventListener("click", () => placeOrder("sell"));
  }
};

const initTimeframeButtons = () => {
  const buttons = document.querySelectorAll(".timeframe-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      buttons.forEach((b) => b.classList.toggle("is-active", b === button));
      currentRange = button.dataset.range;

      const { candles } = await loadAssetData(currentAsset);
      setChartData(chartSeries, candles);
      refreshTradeMarkers();
    });
  });
};

const buildSearchResultItem = (asset) => {
  return `
    <div class="asset-switcher__result" data-symbol="${asset.symbol}" data-asset-class="${asset.assetClass}" data-coingecko-id="${asset.coingeckoId || ""}">
      <span class="asset-switcher__result-symbol mono">${asset.symbol}</span>
      <span class="asset-switcher__result-name">${asset.name}</span>
    </div>
  `;
};

const renderSearchResults = (matches) => {
  const resultsContainer = document.getElementById("asset-switcher-results");

  if (!resultsContainer) {
    return;
  }

  if (matches.length === 0) {
    resultsContainer.classList.remove("is-open");
    resultsContainer.innerHTML = "";
    return;
  }

  resultsContainer.innerHTML = matches.map(buildSearchResultItem).join("");
  resultsContainer.classList.add("is-open");
};

const handleSearchInput = (query) => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    renderSearchResults([]);
    return;
  }

  const matches = SEARCHABLE_ASSETS.filter((asset) => {
    return (
      asset.symbol.toLowerCase().includes(normalizedQuery) ||
      asset.name.toLowerCase().includes(normalizedQuery)
    );
  });

  renderSearchResults(matches);
};

const switchAsset = async (asset) => {
  currentAsset = asset;
  currentRange = "1M";

  const url = new URL(window.location);
  url.searchParams.set("symbol", asset.symbol);
  url.searchParams.set("class", asset.assetClass);

  if (asset.coingeckoId) {
    url.searchParams.set("coingeckoId", asset.coingeckoId);
  } else {
    url.searchParams.delete("coingeckoId");
  }

  window.history.replaceState({}, "", url);

  document.querySelectorAll(".timeframe-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.range === "1M");
  });

  const symbolEl = document.querySelector(".asset-header__symbol");
  const iconEl = document.querySelector(".asset-header__icon");

  if (symbolEl) {
    symbolEl.textContent = `${asset.symbol} · ${asset.assetClass}`;
  }

  if (iconEl) {
    iconEl.textContent = asset.symbol.slice(0, 2).toUpperCase();
  }

  const chartContainer = document.getElementById("chart-container");

  if (chartContainer) {
    destroyChart(chartInstance);
    chartContainer.innerHTML = "";

    const { chart, series } = createCandlestickChart(chartContainer);
    chartInstance = chart;
    chartSeries = series;
    tradeMarkers = createTradeMarkers(chartSeries);
  }

  const { quote, candles } = await loadAssetData(asset);
  const nameEl = document.querySelector(".asset-header__name");

  if (nameEl) {
    nameEl.textContent = quote?.name || asset.symbol;
  }

  updatePriceDisplay(quote);

  if (chartSeries) {
    setChartData(chartSeries, candles);
    refreshTradeMarkers();
  }
};

const initAssetSwitcher = () => {
  const searchInput = document.getElementById("asset-switcher-input");
  const resultsContainer = document.getElementById("asset-switcher-results");

  if (!searchInput || !resultsContainer) {
    return;
  }

  searchInput.addEventListener(
    "input",
    debounce((event) => {
      handleSearchInput(event.target.value);
    }, 250),
  );

  resultsContainer.addEventListener("click", (event) => {
    const resultEl = event.target.closest(".asset-switcher__result");

    if (!resultEl) {
      return;
    }

    const selectedAsset = {
      symbol: resultEl.dataset.symbol,
      assetClass: resultEl.dataset.assetClass,
      coingeckoId: resultEl.dataset.coingeckoId || null,
    };

    searchInput.value = "";
    renderSearchResults([]);
    switchAsset(selectedAsset);
  });

  document.addEventListener("click", (event) => {
    const switcher = document.querySelector(".asset-switcher");

    if (switcher && !switcher.contains(event.target)) {
      renderSearchResults([]);
    }
  });
};

const init = async () => {
  requireAuth();

  currentAsset = getAssetFromURL();

  const symbolEl = document.querySelector(".asset-header__symbol");
  const iconEl = document.querySelector(".asset-header__icon");

  if (symbolEl) {
    symbolEl.textContent = `${currentAsset.symbol} · ${currentAsset.assetClass}`;
  }

  if (iconEl) {
    iconEl.textContent = currentAsset.symbol.slice(0, 2).toUpperCase();
  }

  const chartContainer = document.getElementById("chart-container");

  if (chartContainer) {
    chartContainer.innerHTML = "";

    const { chart, series } = createCandlestickChart(chartContainer);
    chartInstance = chart;
    chartSeries = series;
    tradeMarkers = createTradeMarkers(chartSeries);
  }

  const { quote, candles } = await loadAssetData(currentAsset);
  const nameEl = document.querySelector(".asset-header__name");

  if (nameEl) {
    nameEl.textContent = quote?.name || currentAsset.symbol;
  }

  updatePriceDisplay(quote);

  if (chartSeries) {
    setChartData(chartSeries, candles);
    refreshTradeMarkers();
  }

  updateBalanceDisplay(getPortfolio());

  initQuantityStepper();
  initOrderButtons();
  initTimeframeButtons();
  initAssetSwitcher();
};

init();
