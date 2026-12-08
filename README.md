# 📈 Market Intel

**Don't simplify the market. Make the market easier to understand.**

Market Intel is a crypto market intelligence dashboard built on live Binance USDⓈ-M Futures data.
It runs five independent analysis systems side by side on the same market and explains, in plain
language, *why* each one does or doesn't see a trade setup. Everything runs in the browser: there
is no backend, no account and no trade execution.

**[▶ Open the live dashboard](https://dgamketelaars-star.github.io/crypto-market-intel/)**

> ⚠️ This is a learning and portfolio project. Nothing here is a trading signal or financial
> advice.

<p align="center">
  <img src="docs/screenshots/comparison.jpg" alt="Comparison view: five analysis systems side by side for the same symbols" width="820">
</p>

---

## Why I built it

Most crypto dashboards either throw dozens of indicators at you or hand you a "BUY" button with no
reasoning. I wanted the opposite: a tool that reads market structure step by step, shows its
evidence, and is allowed to say **"no thesis"** when the market isn't clear, instead of forcing a
trade. Running several different approaches next to each other also shows where they agree, and
where they share the same blind spot.

## Features

- **Live market data.** Price, funding, open interest and candles for the top-20 futures symbols
  (plus BTC and ETH), streamed straight from Binance's public REST and WebSocket API.
- **Layered decision pipeline.** Market regime → higher-timeframe structure → trend, momentum and
  volume confirmation → volatility, derivatives and BTC/ETH context. Only then does it form a
  LONG or SHORT thesis, or explicitly conclude that there is none.
- **Structure-first trade plans.** Entry zones, stops and targets come from actual market
  structure, not from a fixed "price ± ATR" shortcut. Day-trade or swing horizon is decided first,
  as an input to the plan.
- **Separate strength and risk scores**, so a strong setup can still be flagged as risky.
- **Setup lifecycle tracking.** Candidate → active → invalidated, completed or expired, saved
  locally in your browser.
- **Explanations everywhere.** Every setup has a "why this stands out" view, and trading terms are
  explained inline.

## Five systems, one market

| Tab | Approach |
|---|---|
| **Onze analist** (A) | My own rule-based engine: the layered pipeline described above. |
| **Open-source model** (B) | A Supertrend triple-confirmation strategy, reimplemented in TypeScript from [freqtrade-strategies](https://github.com/freqtrade/freqtrade-strategies). |
| **Onafhankelijke analyse** (C) | Smart-money concepts (swing highs/lows, BOS/CHOCH, liquidity sweeps), based on [smart-money-concepts](https://github.com/joshyattridge/smart-money-concepts). |
| **Ichimoku Analysis** (D) | Ichimoku Cloud signals, with formulas checked against [pandas-ta-classic](https://github.com/xgboosted/pandas-ta-classic). |
| **AI Meta Analyst** (E) | An LLM (Claude or GPT, your choice) reviews systems A–D and names any blind spots they share. Optional, and uses your own API key. |
| **Vergelijken** | All systems side by side. |

| Our analyst (A) | Open-source model (B) |
|---|---|
| <a href="docs/screenshots/analyst.jpg"><img src="docs/screenshots/analyst.jpg" alt="Setup cards with entry zone, stop, targets, signal strength and risk" width="400"></a> | <a href="docs/screenshots/open-source-model.jpg"><img src="docs/screenshots/open-source-model.jpg" alt="Supertrend strategy signals per symbol with source and licence" width="400"></a> |
| **Smart-money concepts (C)** | **AI Meta Analyst (E)** |
| <a href="docs/screenshots/smart-money-concepts.jpg"><img src="docs/screenshots/smart-money-concepts.jpg" alt="Liquidity sweep and structure setup with explanation" width="400"></a> | <a href="docs/screenshots/ai-meta-analyst.jpg"><img src="docs/screenshots/ai-meta-analyst.jpg" alt="LLM analysis with cost log, independent thesis and shared blind spots" width="400"></a> |

The open-source systems are clean-room TypeScript reimplementations. Each one records its source
repository, commit and the exact functions it is based on, so you can trace every rule back to
where it came from.

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Data:** Binance USDⓈ-M Futures public REST and WebSocket API
- **AI (optional):** Anthropic and OpenAI SDKs, called directly from the browser
- **Quality:** Vitest + Testing Library (660+ tests), oxlint, TypeScript type checking
- **Deployment:** GitHub Actions → GitHub Pages

## Architecture

```
src/
├── services/binance/   REST + WebSocket client for the public futures API
├── store/              live market-data store and symbol universe
├── analysis/           indicators (EMA, RSI, MACD, ADX, ATR, VWAP, OBV, …) and market structure
├── intelligence/       evidence synthesis and the LONG / SHORT / NO-THESIS decision flow
├── setups/             setup families, scoring, trade levels, lifecycle and persistence
├── comparator/         systems B–E and the comparison view
└── components/         dashboard UI
```

`scripts/structuralSanityCheck.ts` replays real historical candles through the pipeline and
reports how it classified market regime and structure, so wrong classifications show up before
new layers are built on top. It checks correctness only; it doesn't measure profitability.

## Security and privacy

- **No backend, no accounts.** All analysis runs in your browser on public market data.
- **Bring your own key.** The AI Meta Analyst is off unless you enter your own Anthropic or OpenAI
  API key. The key is stored only in your browser's localStorage and sent only to that provider.
  It is never committed and never sent to a server of this project. Key-like strings are redacted
  from logs and error messages.
- **Content Security Policy.** The production build only runs its own scripts and can only connect
  to Binance, Anthropic and OpenAI. Injected code couldn't run, and couldn't send a stored key
  anywhere else.

## Run it locally

Requires Node.js 22+.

```bash
npm install
npm run dev      # start the dev server
npm test         # run the test suite
npm run build    # typecheck + production build
npm run lint     # oxlint
```

Every push to `main` is built and deployed to GitHub Pages by
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

## License

[MIT](LICENSE). Systems B, C and D are independent TypeScript reimplementations; the original
projects they are based on keep their own licences (see the table above and each system's
`metadata/provenance.ts`).
