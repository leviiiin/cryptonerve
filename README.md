<div align="center">
  <img src="public/assets/logo.png" />

  <h1 align="center">CryptoNerve — Analytics Dashboard</h1>
</div>

<div align="center">
  <div>
    <img src="https://img.shields.io/badge/-Next.js-black?style=for-the-badge&logo=Next.js&logoColor=white" />
    <img src="https://img.shields.io/badge/-Typescript-3178C6?style=for-the-badge&logo=Typescript&logoColor=white" />
    <img src="https://img.shields.io/badge/-Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
    <img src="https://img.shields.io/badge/-shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white" />
    <img src="https://img.shields.io/badge/-CoinGecko-89f336?style=for-the-badge&logo=coingecko&logoColor=white" />
    <img src="https://img.shields.io/badge/-TradingView-8A00C4?style=for-the-badge&logo=tradingview&logoColor=white" />
  </div>
</div>

## 📋 <a name="table">Table of Contents</a>

1. 📜 [Description](#description)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)

## <a name="description">📜 Description</a>

CryptoNerve — a high-performance Next.js 16 dashboard delivering real-time crypto market data, live orderbooks, and TradingView charts via WebSockets and CoinGecko.

## <a name="tech-stack">⚙️ Tech Stack</a>

- **[Next.js](https://nextjs.org)** is a powerful React framework for building full-stack web applications. It simplifies development with features like server-side rendering, static site generation, and API routes, enabling developers to focus on building products and shipping quickly.

- **[TypeScript](https://www.typescriptlang.org/)** is a superset of JavaScript that adds static typing, providing better tooling, code quality, and error detection for developers. It is ideal for building large-scale applications and enhances the development experience.

- **[Tailwind CSS](https://tailwindcss.com/)** is a utility-first CSS framework that allows developers to rapidly build modern websites by composing styles directly in their HTML markup, which facilitates highly customized designs and ensures the smallest possible production CSS bundles.

- **[Shadcn/ui](https://ui.shadcn.com/docs)** is a collection of beautifully-designed, accessible React components that you copy and paste directly into your project (it is not a traditional npm library), giving you full source code ownership and total customization control to build your own design system often utilizing Tailwind CSS.

- **[CoinGecko API](https://jsm.dev/crypto-gecko)** is a comprehensive and reliable RESTful API that provides real-time and historical cryptocurrency market data, including prices, market capitalization, volume, and exchange information, enabling developers to build crypto tracking, analysis, and portfolio management applications.

- **[TradingView](https://www.tradingview.com/lightweight-charts/)** is a high-performance financial visualization library that provides interactive charting capabilities for rendering complex OHLCV data. It enables the integration of responsive candlestick charts and technical indicators, allowing users to perform professional-grade technical analysis with low-latency updates and surgical precision.

## <a name="features">🔋 Features</a>

☑️ **Home Dashboard**: Showcases essential market indicators such as Total Market Cap and BTC & ETH dominance, along with a live-updating list of Trending Tokens, all fetched in real-time via CoinGecko’s `/global` and `/search/trending` endpoints.

✅ **Token Discovery Page**: Presents a detailed, sortable, and searchable table of key token metrics (Price, 24h Change, Market Cap Rank) for broad market analysis, powered by the scalable `/coins/markets` API and enhanced with pagination for smooth browsing.

☑️ **Detailed Token Overview**: Offers a quick snapshot of any chosen token, including its logo, current price, and market cap rank, using the `/coins/{id}` API for primary data and the CGSimplePrice WebSocket for continuous live price updates.

✅ **Interactive Candlestick Chart**: Utilizes TradingView Lightweight Charts to depict price trends and market activity with high precision, displaying multi-timeframe OHLCV data sourced from CoinGecko’s optimized market endpoints.

☑️ **Real-Time Trades & Orderbook**: Streams live market activity as it happens, showing an ongoing feed of buy/sell orders and executed trades via low-latency WebSockets.

✅ **Smart Currency Converter**: An interactive tool enabling instant conversion between coins and dozens of supported fiat and crypto currencies, leveraging the `/simple/supported_vs_currencies` and `/simple/price` endpoints for precise calculations.

☑️ **Exchange & Trading Pairs**: Lets users explore trading options by showing aggregated lists of exchanges and their available trading pairs, all sourced from `/exchanges` and `/exchanges/{id}/tickers` APIs.

✅ **Global Search Functionality**: Features a unified search bar to quickly find any crypto asset by name or symbol, seamlessly linking to the corresponding Token Detail Page via `/search` and `/coins/{id}` endpoints.
