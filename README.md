# TradeSphere — Simulated Trading Dashboard

TradeSphere is a frontend-only cryptocurrency and market-trading dashboard built with HTML, CSS, and vanilla JavaScript. It provides an interactive environment for exploring market data, managing a demo portfolio, and practising simulated buy and sell transactions.

**Important:** TradeSphere is a learning and portfolio project. It does not execute real trades, hold funds, or connect to a brokerage or exchange account.

## Features

- **Dashboard overview** — view account balance, portfolio holdings, asset values, and transaction summaries.
- **Market explorer** — browse market assets, search listings, and view available market information.
- **Market data integrations** — retrieve cryptocurrency data through CoinGecko and supported financial market data through Twelve Data.
- **Interactive charts** — view market price data with charting functionality, including candlestick-style visualisation where supported by the selected data.
- **Simulated trading** — practise demo buy and sell transactions and see portfolio values update.
- **Portfolio tracking** — review cash balance, holdings, quantities, and average purchase prices.
- **Transaction history** — review past simulated transactions and use available history filters.
- **Demo account interface** — explore registration, login, and account settings in the browser.
- **Theme and responsive interface** — use the dashboard across different screen sizes and switch between light and dark themes.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Fetch API and asynchronous JavaScript
- CoinGecko API
- Twelve Data API
- Browser localStorage
- JavaScript charting integration

## Project Architecture

The JavaScript is organised into feature-focused modules:

| Directory / file | Responsibility |
| --- | --- |
| `js/state/` | Authentication and portfolio state management |
| `js/pages/` | Page-specific behaviour for dashboard, markets, trading, history, and authentication |
| `js/api/` | External market-data integrations |
| `js/charts/` | Chart-related functionality |
| `js/ui/` | Shared interface behaviour such as navigation, themes, notifications, and ticker elements |
| `js/utils.js` | Shared utility functions |

The HTML and CSS provide the page structure and presentation, while JavaScript modules handle application state, market data, chart interactions, and simulated transactions.

## Getting Started

TradeSphere is a browser-based frontend project.

1. Clone or download this repository.
2. Open the project folder in your code editor.
3. Run the main HTML page using a local development server, such as the VS Code Live Server extension.
4. Open the local address provided by the server in your browser.

Some market-data features depend on valid API access and may be limited by provider availability, rate limits, or API configuration.

## How Simulated Trading Works

TradeSphere updates a demo portfolio in the browser when a simulated buy or sell action is made. Portfolio information, cash balance, holdings, and transaction records are stored using browser localStorage.

This means the data is local to the browser and device. It is not synchronised to a server or shared securely between devices.

## Current Limitations and Security Notes

TradeSphere is intended for frontend development practice and demonstration, not production financial use.

- **No real trading:** buy and sell actions are simulations only. No exchange orders or payments are submitted.
- **No backend or database:** application data is stored in the browser.
- **Demo authentication only:** the account interface is a frontend demonstration, not production-grade authentication.
- **Portfolio isolation is not yet complete:** portfolio data currently uses a shared browser storage key rather than a separate data store for each account. Do not use this version to manage private or real financial information.
- **API key exposure:** the current Twelve Data integration contains an API key in client-side JavaScript. A key embedded in a public frontend can be copied and misused. Revoke or regenerate the exposed key with the provider, and do not publish a replacement key in frontend code. For a production application, route requests through a secured backend or serverless function and keep secrets in server-side environment variables.
- **External API constraints:** market-data availability, freshness, and request limits depend on the external providers.

Never enter real passwords, payment information, or sensitive financial data into this demo.

## Learning Goals

This project demonstrates practical frontend development concepts, including:

- Modular JavaScript and separation of concerns.
- Managing application state in the browser.
- Working with REST APIs using Fetch and async/await.
- Rendering dynamic market and portfolio data.
- Building interactive charts and dashboard interfaces.
- Handling simulated transactions and transaction history.
- Persisting demo preferences and data with localStorage.
- Creating responsive layouts and light/dark themes.

## Future Improvements

Possible next steps include:

- Isolating portfolio data by authenticated account.
- Moving API credentials and external requests behind a secure backend or serverless function.
- Introducing a persistent database and secure authentication.
- Adding automated tests for portfolio calculations and simulated trades.
- Improving validation, error handling, and accessibility.
- Integrating a real trading provider only after appropriate security, compliance, and backend work.

## Author

**Christian Sokari**

Frontend developer focused on building practical web applications with HTML, CSS, and JavaScript.

- GitHub: [@CDS-hub01](https://github.com/CDS-hub01)

---

TradeSphere is an educational portfolio project. Market data is provided by external services and should not be treated as financial advice or a guarantee of trading performance.
