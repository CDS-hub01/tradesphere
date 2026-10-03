// dashboard.js
// Page controller for dashboard.html. Reads the current portfolio from
// state/portfolio.js and renders it into the summary cards, holdings
// table, and watchlist section. No API calls in this file, everything
// needed already lives in the portfolio itself, which is also why
// init() below is NOT async, unlike home.js and markets.js, there's
// no network request to await here, just a synchronous localStorage read.

import { getPortfolio } from "../state/portfolio.js";
import { requireAuth } from "../state/auth.js";
import { formatCurrency } from "../utils.js";

const calculateInvestedValue = (holdings) => {
  return holdings.reduce((total, holding) => {
    return total + holding.avgPrice * holding.quantity;
  }, 0);
};

const renderSummaryCards = (portfolio) => {
  const investedValue = calculateInvestedValue(portfolio.holdings);
  const totalValue = portfolio.cashBalance + investedValue;

  const cards = document.querySelectorAll(".summary-card__value");

  if (cards.length < 3) {
    return;
  }

  cards[0].textContent = formatCurrency(totalValue);
  cards[1].textContent = formatCurrency(portfolio.cashBalance);
  cards[2].textContent = formatCurrency(investedValue);
};

const buildHoldingRow = (holding) => {
  const value = holding.avgPrice * holding.quantity;
  const iconLetters = holding.symbol.slice(0, 2).toUpperCase();

  return `
    <tr class="asset-row" data-symbol="${holding.symbol}">
      <td>
        <div class="asset-row__name">
          <span class="asset-row__icon mono">${iconLetters}</span>
          <div>
            <span class="asset-row__label">${holding.name || holding.symbol}</span>
            <span class="asset-row__symbol mono">${holding.symbol}</span>
          </div>
        </div>
      </td>
      <td class="mono">${holding.quantity}</td>
      <td class="mono">${formatCurrency(holding.avgPrice)}</td>
      <td class="mono">-</td>
      <td class="mono">${formatCurrency(value)}</td>
      <td class="mono">-</td>
    </tr>
  `;
};

const renderHoldings = (holdings) => {
  const tbody = document.getElementById("holdings-table-body");

  if (!tbody) {
    return;
  }

  if (!holdings || holdings.length === 0) {
    return;
  }

  tbody.innerHTML = holdings.map(buildHoldingRow).join("");
};

const init = () => {
  // Checked first, before anything else on this page runs. If nobody's
  // logged in, this redirects to login.html immediately.
  requireAuth();

  const portfolio = getPortfolio();

  renderSummaryCards(portfolio);
  renderHoldings(portfolio.holdings);
};

init();
