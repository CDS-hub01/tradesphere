// twelvedata.js
// Handles all communication with the Twelve Data API for stocks AND forex.

const API_KEY = "44e11a6c673044108e2030de503f1cdc";

export const fetchQuoteList = async (symbols) => {
  try {
    const symbolString = symbols.join(",");

    const response = await fetch(
      `https://api.twelvedata.com/quote?symbol=${symbolString}&apikey=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error(`Twelve Data request failed: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === "error") {
      throw new Error(data.message || "Twelve Data returned an error");
    }

    return symbols
      .map((symbol) => {
        const quote = data[symbol];

        if (!quote) {
          return null;
        }

        return {
          symbol: quote.symbol,
          name: quote.name,
          price: parseFloat(quote.close),
          change24h: parseFloat(quote.percent_change),
          volume: parseFloat(quote.volume),
        };
      })
      .filter((quote) => quote !== null);
  } catch (error) {
    console.error("Failed to fetch quote list:", error);
    return [];
  }
};

export const fetchQuote = async (symbol) => {
  try {
    const response = await fetch(
      `https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error(`Twelve Data request failed: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === "error") {
      throw new Error(data.message || "Twelve Data returned an error");
    }

    return {
      symbol: data.symbol,
      name: data.name,
      price: parseFloat(data.close),
      change24h: parseFloat(data.percent_change),
      volume: parseFloat(data.volume),
    };
  } catch (error) {
    console.error(`Failed to fetch quote for ${symbol}:`, error);
    return null;
  }
};

export const fetchTimeSeries = async (
  symbol,
  interval = "1day",
  outputSize = 30,
) => {
  try {
    const response = await fetch(
      `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${interval}&outputsize=${outputSize}&apikey=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error(`Twelve Data request failed: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === "error") {
      throw new Error(data.message || "Twelve Data returned an error");
    }

    return data.values
      .map((candle) => ({
        time: Math.floor(new Date(candle.datetime).getTime() / 1000),
        open: parseFloat(candle.open),
        high: parseFloat(candle.high),
        low: parseFloat(candle.low),
        close: parseFloat(candle.close),
      }))
      .reverse();
  } catch (error) {
    console.error(`Failed to fetch time series for ${symbol}:`, error);
    return [];
  }
};
