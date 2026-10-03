// markets.js
// Page controller for markets.html. Fetches all three asset classes,
// handles tab switching, search filtering, and clicking through to the
// Trade page. Data is fetched once and cached in memory, tab switches
// and searches never trigger new network requests.

import { fetchCryptoList } from "../api/coingecko.js";
import { fetchQuoteList } from "../api/twelvedata.js";
import {
  formatCurrency,
  formatCompactCurrency,
  formatPercent,
  debounce,
} from "../utils.js";

const WATCHLIST_STOCKS = ["AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "NVDA"];
const WATCHLIST_FOREX = [
  "EUR/USD",
  "GBP/USD",
  "USD/JPY",
  "AUD/USD",
  "USD/CAD",
  "USD/CHF",
];

let currentAssetClass = "stocks";
let cachedAssets = { stocks: [], crypto: [], forex: [] };

const SPARKLINE_UP = "0,20 15,18 30,22 45,14 60,16 75,8 100,10";
const SPARKLINE_DOWN = "0,10 15,14 30,9 45,18 60,15 75,22 100,20";

const buildAssetRow = (item, assetClass) => {
  const isUp = item.change24h >= 0;
  const changeClass = isUp ? "is-up" : "is-down";
  const sparklinePoints = isUp ? SPARKLINE_UP : SPARKLINE_DOWN;
  const iconLetters = item.symbol.slice(0, 2).toUpperCase();

  const marketCapDisplay =
    assetClass === "crypto" ? formatCompactCurrency(item.marketCap) : "$-";

  return `
       <tr class="asset-row" data-symbol="${item.symbol}" data-asset-class="${assetClass}" data-coingecko-id="${item.coingeckoId || ""}">
      <td class="markets-table__star-col">
        <button type="button" class="watchlist-star" data-symbol="${item.symbol}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.8l7.1-.7z" />
          </svg>
        </button>
      </td>
      <td>
        <div class="asset-row__name">
          <span class="asset-row__icon mono">${iconLetters}</span>
          <div>
            <span class="asset-row__label">${item.name || item.symbol}</span>
            <span class="asset-row__symbol mono">${item.symbol}</span>
          </div>
        </div>
      </td>
      <td class="mono">${formatCurrency(item.price)}</td>
      <td class="mono markets-table__cap-col">${marketCapDisplay}</td>
      <td class="mono">${formatCompactCurrency(item.volume)}</td>
      <td class="markets-table__sparkline-col">
        <svg class="sparkline" viewBox="0 0 100 32" preserveAspectRatio="none">
          <polyline points="${sparklinePoints}" />
        </svg>
      </td>
      <td class="mono asset-row__change ${changeClass}">${formatPercent(item.change24h)}</td>
    </tr>
  `;
};

const renderTable = (items, assetClass) => {
  const tbody = document.getElementById("assets-table-body");

  if (!tbody) {
    return;
  }

  if (!items || items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="markets-table__loading mono">No assets found.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = items
    .map((item) => buildAssetRow(item, assetClass))
    .join("");
};

const switchTab = (assetClass) => {
  currentAssetClass = assetClass;

  const tabButtons = document.querySelectorAll(".market-tabs__item");

  tabButtons.forEach((button) => {
    const isActive = button.dataset.assetClass === assetClass;
    button.classList.toggle("is-active", isActive);
  });

  const searchInput = document.getElementById("markets-search");

  if (searchInput) {
    searchInput.value = "";
  }

  renderTable(cachedAssets[assetClass], assetClass);
};

const filterAssets = (query) => {
  const normalizedQuery = query.trim().toLowerCase();
  const currentList = cachedAssets[currentAssetClass];

  if (!normalizedQuery) {
    renderTable(currentList, currentAssetClass);
    return;
  }

  const filtered = currentList.filter((item) => {
    return (
      item.symbol.toLowerCase().includes(normalizedQuery) ||
      (item.name && item.name.toLowerCase().includes(normalizedQuery))
    );
  });

  renderTable(filtered, currentAssetClass);
};

const init = async () => {
  const [cryptoList, stockList, forexList] = await Promise.all([
    fetchCryptoList(),
    fetchQuoteList(WATCHLIST_STOCKS),
    fetchQuoteList(WATCHLIST_FOREX),
  ]);

  cachedAssets = {
    stocks: stockList,
    crypto: cryptoList,
    forex: forexList,
  };

  renderTable(cachedAssets[currentAssetClass], currentAssetClass);

  const tabButtons = document.querySelectorAll(".market-tabs__item");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      switchTab(button.dataset.assetClass);
    });
  });

  const searchInput = document.getElementById("markets-search");

  if (searchInput) {
    searchInput.addEventListener(
      "input",
      debounce((event) => {
        filterAssets(event.target.value);
      }, 300),
    );
  }

  const tbody = document.getElementById("assets-table-body");

  if (tbody) {
    tbody.addEventListener("click", (event) => {
      const starButton = event.target.closest(".watchlist-star");

      if (starButton) {
        starButton.classList.toggle("is-active");
        return;
      }

      const row = event.target.closest(".asset-row");

      if (row) {
        const symbol = row.dataset.symbol;
        const assetClass = row.dataset.assetClass;
        const coingeckoId = row.dataset.coingeckoId;

        let url = `trade.html?symbol=${encodeURIComponent(symbol)}&class=${encodeURIComponent(assetClass)}`;

        if (coingeckoId) {
          url += `&coingeckoId=${encodeURIComponent(coingeckoId)}`;
        }

        window.location.href = url;
      }
    });
  }
};

init();
