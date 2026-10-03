// coingecko.js
// Handles all communication with the CoinGecko API for crypto data.
// This is the ONLY file that should ever call CoinGecko directly.
// Everything else imports functions from here instead.

export const fetchCryptoList = async () => {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1",
    );

    if (!response.ok) {
      throw new Error(`CoinGecko request failed: ${response.status}`);
    }

    const data = await response.json();

    return data.map((coin) => ({
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      price: coin.current_price,
      change24h: coin.price_change_percentage_24h,
      marketCap: coin.market_cap,
      volume: coin.total_volume,
      coingeckoId: coin.id,
    }));
  } catch (error) {
    console.error("Failed to fetch crypto list:", error);
    return [];
  }
};

export const fetchCryptoPrice = async (coinId) => {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`,
    );

    if (!response.ok) {
      throw new Error(`CoinGecko request failed: ${response.status}`);
    }

    const data = await response.json();
    const coinData = data[coinId];

    if (!coinData) {
      throw new Error(`No price data found for ${coinId}`);
    }

    return {
      symbol: coinId.toUpperCase(),
      price: coinData.usd,
      change24h: coinData.usd_24h_change,
    };
  } catch (error) {
    console.error(`Failed to fetch price for ${coinId}:`, error);
    return null;
  }
};

export const fetchCryptoOHLC = async (coinId, days = 30) => {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/ohlc?vs_currency=usd&days=${days}`,
    );

    if (!response.ok) {
      throw new Error(`CoinGecko OHLC request failed: ${response.status}`);
    }

    const data = await response.json();

    return data.map((candle) => ({
      time: candle[0] / 1000,
      open: candle[1],
      high: candle[2],
      low: candle[3],
      close: candle[4],
    }));
  } catch (error) {
    console.error(`Failed to fetch OHLC for ${coinId}:`, error);
    return [];
  }
};
