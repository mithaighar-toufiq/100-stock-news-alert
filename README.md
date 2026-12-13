# #100 Stock News Alert — Intermediate

A stock watchlist with price-move alerts and a news feed, built as one offline HTML file.

**Honesty note:** All prices and headlines are **SIMULATED** sample data generated locally. This is not real market data, not real news, and not financial advice.

## Features
- Watchlist: add/remove tickers (seeded: ACME, NOVT, HELI, ORBT, MEDX, FOOD, or any custom ticker) with a per-stock alert threshold in %.
- Simulate price ticks manually or with auto-tick; crossing a threshold creates an alert in the alert log.
- Canvas price chart for the first watchlist stock, with price history.
- Simulated news feed with keyword filtering.
- Validation (ticker format, threshold range, duplicates), empty states, localStorage persistence.

## Run
Open `index.html` in any browser (works from `file://`, fully offline, no external assets or APIs).

## Tech
Vanilla HTML/CSS/JavaScript, Canvas 2D, localStorage.

## Limits
- Prices move by a local random walk — no real exchange, API, or live feed.
- Alerts only fire while the page is open; no push/email notifications.
- Data is stored only in your browser's localStorage.

Built by MITHAIGHAR TOUFIQ
