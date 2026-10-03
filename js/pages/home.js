// home.js
// Page controller for index.html. Fetches a small mix of crypto, stock,
// and forex prices, then renders them into both the ticker strip and
// the "Today's movers" table.

import { fetchCryptoList } from "../api/coingecko.js";
import { fetchQuoteList } from "../api/twelvedata.js";
import { renderTicker } from "../ui/ticker.js";
import { formatCurrency, formatPercent } from "../utils.js";

const WATCHLIST_STOCKS = ["AAPL", "MSFT", "GOOGL"];
const WATCHLIST_FOREX = ["EUR/USD", "GBP/USD", "USD/JPY"];

const buildMoverRow = (item) => {
  const changeClass = item.change24h >= 0 ? "is-up" : "is-down";
  const iconLetters = item.symbol.slice(0, 2).toUpperCase();

  return `
    <tr class="asset-row">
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
      <td class="mono asset-row__change ${changeClass}">${formatPercent(item.change24h)}</td>
    </tr>
  `;
};

const renderMovers = (items) => {
  const tbody = document.getElementById("movers-table-body");

  if (!tbody) {
    return;
  }

  if (!items || items.length === 0) {
    return;
  }

  tbody.innerHTML = items.map(buildMoverRow).join("");
};

const init = async () => {
  const [cryptoList, stockList, forexList] = await Promise.all([
    fetchCryptoList(),
    fetchQuoteList(WATCHLIST_STOCKS),
    fetchQuoteList(WATCHLIST_FOREX),
  ]);

  const combinedList = [...cryptoList.slice(0, 4), ...stockList, ...forexList];

  renderTicker(combinedList);
  renderMovers(combinedList);
};

init();
