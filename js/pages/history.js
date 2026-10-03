// history.js
// Page controller for history.html. Reads transaction history from
// state/portfolio.js and renders it, with the type (All/Buy/Sell) and
// asset (All/Stocks/Crypto/Forex) filter pills working together.
// No API calls needed here, same reasoning as dashboard.js.

import { getPortfolio } from "../state/portfolio.js";
import { requireAuth } from "../state/auth.js";
import { formatCurrency } from "../utils.js";

let currentTypeFilter = "all";
let currentAssetFilter = "all";
let cachedTransactions = [];

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const buildTransactionRow = (transaction) => {
  const badgeClass =
    transaction.type === "buy" ? "type-badge--buy" : "type-badge--sell";

  return `
    <tr>
      <td class="mono">${formatDate(transaction.date)}</td>
      <td>${transaction.name || transaction.symbol} <span class="mono" style="color: var(--color-text-muted);">${transaction.symbol}</span></td>
      <td><span class="type-badge ${badgeClass}">${transaction.type.toUpperCase()}</span></td>
      <td class="mono">${transaction.quantity}</td>
      <td class="mono">${formatCurrency(transaction.price)}</td>
      <td class="mono">${formatCurrency(transaction.total)}</td>
    </tr>
  `;
};

const renderTransactions = (transactions) => {
  const tbody = document.getElementById("history-table-body");

  if (!tbody) {
    return;
  }

  if (!transactions || transactions.length === 0) {
    const message =
      cachedTransactions.length === 0
        ? "No transactions yet. Head to Trade to place your first order."
        : "No transactions match these filters.";

    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="markets-table__loading mono">${message}</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = transactions.map(buildTransactionRow).join("");
};

const applyFilters = () => {
  const filtered = cachedTransactions.filter((transaction) => {
    const matchesType =
      currentTypeFilter === "all" || transaction.type === currentTypeFilter;
    const matchesAsset =
      currentAssetFilter === "all" ||
      transaction.assetClass === currentAssetFilter;

    return matchesType && matchesAsset;
  });

  renderTransactions(filtered);
};

const initFilterGroup = (groupId, setFilterValue) => {
  const group = document.getElementById(groupId);

  if (!group) {
    return;
  }

  const buttons = group.querySelectorAll(".filter-pill");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.toggle("is-active", b === button));

      setFilterValue(button.dataset.type || button.dataset.asset);
      applyFilters();
    });
  });
};

const init = () => {
  // Checked first, before reading the portfolio or rendering anything.
  requireAuth();

  const portfolio = getPortfolio();

  cachedTransactions = [...portfolio.transactions].reverse();

  renderTransactions(cachedTransactions);

  initFilterGroup("type-filter", (value) => {
    currentTypeFilter = value;
  });

  initFilterGroup("asset-filter", (value) => {
    currentAssetFilter = value;
  });
};

init();
