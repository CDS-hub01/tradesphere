# TradeSphere

TradeSphere is a browser-based market exploration and simulated trading application built with HTML, CSS, and vanilla JavaScript. It brings cryptocurrency, stock, and forex market data into one interface and lets visitors practise buy and sell transactions with a demo portfolio.

> **Educational demo only:** TradeSphere does not place real orders, connect to brokerage accounts, or hold funds. All portfolio balances and transactions are simulated.

## What you can explore

- **Marketing pages:** Home, About, Pricing, and Contact.
- **Market explorer:** Browse cryptocurrency, stock, and forex listings, switch asset classes, and search the loaded market data.
- **Asset detail and charts:** Open an asset from the markets list, view its quote and historical candles, and switch chart timeframes.
- **Simulated orders:** Place demo buy and sell orders and see the local portfolio balance and holdings update.
- **Portfolio dashboard:** Review the demo cash balance, holdings, and portfolio summary.
- **Transaction history:** Review simulated buy and sell records and filter by transaction type or asset class.
- **Demo profile flow:** Create a browser-local profile, open a demo session, and view the profile page.
- **Interface preferences:** Switch between light and dark themes and use the responsive application sidebar.

## Technology

- HTML5 and CSS3
- Vanilla JavaScript using ES modules
- Browser Fetch API with async/await
- CoinGecko API for cryptocurrency data
- Twelve Data API for stock and forex quotes and time-series data
- TradingView Lightweight Charts for candlestick charts
- Browser `localStorage` for demo profile, session, theme, and portfolio data

## Project structure

```text
TradeSphere/
├── index.html
├── about.html
├── pricing.html
├── contact.html
├── login.html
├── signup.html
├── dashboard.html
├── markets.html
├── trade.html
├── history.html
├── settings.html
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── app-shell.css
│   └── pages/
│       ├── about.css
│       ├── auth.css
│       ├── contact.css
│       ├── dashboard.css
│       ├── history.css
│       ├── home.css
│       ├── markets.css
│       ├── pricing.css
│       ├── settings.css
│       └── trade.css
└── js/
    ├── api/
    │   ├── coingecko.js
    │   └── twelvedata.js
    ├── charts/
    │   └── candlestick.js
    ├── pages/
    │   ├── auth.js
    │   ├── contact.js
    │   ├── dashboard.js
    │   ├── history.js
    │   ├── home.js
    │   ├── markets.js
    │   ├── settings.js
    │   └── trade.js
    ├── state/
    │   ├── auth.js
    │   └── portfolio.js
    ├── ui/
    │   ├── app-nav.js
    │   ├── nav.js
    │   ├── theme.js
    │   ├── ticker.js
    │   └── toast.js
    └── utils.js
```

## Run locally

The project uses browser JavaScript modules, so open it through a local web server rather than relying on a direct `file://` URL.

1. Clone or download this repository.
2. Open the project folder in your editor.
3. Start a local server, for example with the VS Code Live Server extension.
4. Open the local URL and start at `index.html`.

The candlestick chart library is loaded from the unpkg CDN. Market pages also require network access to their data providers. If a provider is unavailable, rate-limited, or rejects the request, some market values or charts may not load.

## How the demo portfolio works

The portfolio module starts with a simulated **$10,000 USD** cash balance. Buy and sell actions update cash, holdings, average purchase price, and transaction records. The dashboard and history pages read this data from browser storage.

The current implementation stores the portfolio under one shared `localStorage` key, `tradesphere_portfolio`. It is therefore **not isolated by demo profile**: profiles opened in the same browser can see and change the same portfolio. Data is local to that browser and is not synchronised across devices.

## Demo account behaviour

The sign-up and login screens are interface demonstrations, not real authentication:

- Demo profile names and email addresses are stored in browser `localStorage`.
- Sign-up checks the password fields, but the password is not saved or verified later.
- Login identifies a demo profile by email; it does not authenticate the submitted password. If an email is new, the current login flow creates a local demo profile automatically.
- Google sign-in is not connected to Google.
- The active demo session is represented by browser storage flags, not a server-issued session.

Do not use real passwords, private account details, or sensitive financial information in this project.

## Security and production limitations

TradeSphere is a frontend learning project and is not suitable for real financial activity or production account management.

- **Exposed API credential:** The Twelve Data key is embedded in `js/api/twelvedata.js`. A key shipped to the browser is visible to visitors. Revoke or rotate the exposed key with the provider. Do not replace it with another secret in frontend code. Production API requests should pass through a secured backend or serverless function that stores credentials server-side.
- **No secure authentication:** There is no backend identity provider, password verification, server-side session, or access-control enforcement. Client-side route checks are only a demo convenience.
- **Shared portfolio storage:** All demo profiles in the same browser use the same portfolio record. This does not provide account-level data separation.
- **Browser-only persistence:** Clearing site data or changing browsers/devices can remove or separate the demo data. Browser storage can also be inspected or modified by the person using the browser.
- **No real financial operations:** Orders are simulated. There are no deposits, withdrawals, payments, exchange orders, or brokerage connections.
- **External data dependencies:** Quote freshness, coverage, availability, and request limits depend on CoinGecko and Twelve Data.

For a production version, the project would need a backend, secure authentication and authorization, per-user data ownership checks, server-side API credentials, validation on the server, and appropriate financial, legal, and operational safeguards.

## Learning outcomes

This project provides practice with:

- Structuring a multi-page frontend with feature-based JavaScript modules.
- Fetching and transforming external REST API responses.
- Managing and persisting client-side application state.
- Implementing simulated trading calculations and transaction records.
- Rendering market data and candlestick charts.
- Building search, filters, navigation, and theme preferences.
- Separating page controllers, API clients, state modules, chart utilities, and shared UI behaviour.

## Author

**Christian Sokari**  
Frontend developer focused on building practical web applications with HTML, CSS, and JavaScript.

- GitHub: [@CDS-hub01](https://github.com/CDS-hub01)

---

TradeSphere is an educational portfolio project. Market data is provided by third-party services and is not investment advice.
