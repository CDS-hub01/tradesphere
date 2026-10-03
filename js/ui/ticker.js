// ticker.js
// Renders the scrolling ticker strip on the homepage. DOM-only.

import { formatCurrency, formatPercent } from "../utils.js";

export const renderTicker = (items) => {
  const track = document.getElementById("ticker-track");

  if (!track) {
    return;
  }

  if (!items || items.length === 0) {
    return;
  }

  const itemsHTML = items
    .map((item) => {
      const changeClass = item.change24h >= 0 ? "up" : "down";

      return `<span class="ticker-item"><strong>${item.symbol}</strong> ${formatCurrency(item.price)} <span class="${changeClass}">${formatPercent(item.change24h)}</span></span>`;
    })
    .join("");

  track.innerHTML = itemsHTML + itemsHTML;
};
