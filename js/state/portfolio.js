// portfolio.js
// Owns the user's simulated trading account: cash balance, holdings,
// and transaction history. Persisted in localStorage.

const STARTING_BALANCE = 10000;
const STORAGE_KEY = "tradesphere_portfolio";

const savePortfolio = (portfolio) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
};

export const getPortfolio = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    const starterPortfolio = {
      cashBalance: STARTING_BALANCE,
      holdings: [],
      transactions: [],
    };

    savePortfolio(starterPortfolio);
    return starterPortfolio;
  }

  return JSON.parse(stored);
};

export const buyAsset = ({ symbol, name, assetClass, quantity, price }) => {
  const portfolio = getPortfolio();
  const totalCost = quantity * price;

  if (totalCost > portfolio.cashBalance) {
    return {
      success: false,
      message: "Not enough cash available for this order.",
    };
  }

  const existingHolding = portfolio.holdings.find(
    (holding) => holding.symbol === symbol,
  );

  if (existingHolding) {
    const combinedQuantity = existingHolding.quantity + quantity;
    const combinedCost =
      existingHolding.avgPrice * existingHolding.quantity + totalCost;

    existingHolding.quantity = combinedQuantity;
    existingHolding.avgPrice = combinedCost / combinedQuantity;
  } else {
    portfolio.holdings.push({
      symbol,
      name,
      assetClass,
      quantity,
      avgPrice: price,
    });
  }

  portfolio.cashBalance -= totalCost;

  portfolio.transactions.push({
    id: Date.now(),
    type: "buy",
    symbol,
    name,
    assetClass,
    quantity,
    price,
    total: totalCost,
    date: new Date().toISOString(),
  });

  savePortfolio(portfolio);

  return { success: true, portfolio };
};

export const sellAsset = ({ symbol, quantity, price }) => {
  const portfolio = getPortfolio();

  const existingHolding = portfolio.holdings.find(
    (holding) => holding.symbol === symbol,
  );

  if (!existingHolding || existingHolding.quantity < quantity) {
    return {
      success: false,
      message: "You do not own enough of this asset to sell.",
    };
  }

  const totalValue = quantity * price;

  existingHolding.quantity -= quantity;

  if (existingHolding.quantity === 0) {
    portfolio.holdings = portfolio.holdings.filter(
      (holding) => holding.symbol !== symbol,
    );
  }

  portfolio.cashBalance += totalValue;

  portfolio.transactions.push({
    id: Date.now(),
    type: "sell",
    symbol,
    name: existingHolding.name,
    assetClass: existingHolding.assetClass,
    quantity,
    price,
    total: totalValue,
    date: new Date().toISOString(),
  });

  savePortfolio(portfolio);

  return { success: true, portfolio };
};

export const resetPortfolio = () => {
  const starterPortfolio = {
    cashBalance: STARTING_BALANCE,
    holdings: [],
    transactions: [],
  };

  savePortfolio(starterPortfolio);

  return starterPortfolio;
};
