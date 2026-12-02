# Growth Commerce Dashboard

A responsive single-page ecommerce admin dashboard built with React and Vite for **Growth Commerce**, covering the **17–28 Nov 2026** reporting period in USD.

## Overview

The dashboard presents key order metrics and a filterable transaction log in a clean, accessible layout:

- **Sidebar Navigation**: Persistent `#163D37` navigation rail on desktop (`232px` wide) with the Growth Commerce brand logo, `Overview` and `Transactions` anchor links, and `Admin workspace` footer; collapses into a keyboard-accessible dropdown menu on viewports below `768px`.
- **Page Header**: Displays the `Sales overview` title, reporting period (`17–28 Nov 2026`), and mobile navigation toggle button.
- **Summary Cards**: Four full-dataset KPI cards displaying **Paid revenue** (`$1,165.00`), **Total orders** (`24`), **Pending orders** (`4`), and **Refunded orders** (`4`).
- **Transactions Table**: Displays all 24 transactions sorted by date descending (`2026-11-28` to `2026-11-17`), with USD currency formatting, distinct status badges (`Paid`, `Pending`, `Refunded`), displayed row count, empty state, and instant status filtering (`All`, `Paid`, `Pending`, `Refunded`) that leaves summary card totals unchanged.
- **Loading & Error Handling**: Displays accessible status notices (`role="status"`) while fetching data and a readable alert (`role="alert"`) with a working `Retry` action if loading fails.

## Technology Stack

- **React** `18.3.1` (`react`, `react-dom`) — functional components and hooks (`useState`, `useEffect`, `useRef`, `useCallback`, `useMemo`)
- **Vite** `5.4.21` — development server, production bundler, and preview server
- **CSS Modules & Custom Properties** — scoped component styling with CSS Grid and Flexbox (no external UI or CSS frameworks, no inline styles)

## Project Folder Structure

```text
react-starter/
├── index.html
├── package.json
├── README.md
├── COMPLETION_NOTE.txt
├── public/
│   └── data/
│       └── transactions.json
└── src/
    ├── App.jsx
    ├── App.module.css
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   └── logo.svg
    ├── components/
    │   ├── Header.jsx
    │   ├── Header.module.css
    │   ├── MainContent.jsx
    │   ├── MainContent.module.css
    │   ├── Sidebar.jsx
    │   ├── Sidebar.module.css
    │   ├── SummaryCard.jsx
    │   ├── SummaryCard.module.css
    │   ├── SummaryIcon.jsx
    │   ├── TransactionTable.jsx
    │   └── TransactionTable.module.css
    └── utils/
        └── formatters.js
```

## Installation

Prerequisites: **Node.js 20+** and **npm**.

```bash
npm install
```

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/`).

## Production Build

Create an optimized static build in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Data Source

Transaction data is loaded once on mount in `src/App.jsx` via a base-aware relative URL:

```js
`${import.meta.env.BASE_URL}data/transactions.json`
```

The dataset in `public/data/transactions.json` contains store metadata (`store`, `currency`, `period`) and 24 transaction records (`ORD-1048` down to `ORD-1025`), each with `id`, `date`, `customer`, `product`, `amount`, and `status`.

## Responsive Design

- **Desktop (`1440px`, `1024px`)**: `232px` sticky left sidebar + fluid main workspace; 4 summary cards in one row (`24px` gap at `>=1200px`, `16px` gap and `24px` value scale at `1024px–1199px`) above the full 6-column table.
- **Tablet (`768px`)**: Sidebar remains visible (`232px`), summary cards reflow to a `2×2` grid, and the transactions table scrolls horizontally inside its panel container without page-level overflow.
- **Mobile (`360px`, `390px`)**: Sidebar collapses into a `60px` top navigation bar with a keyboard-operable hamburger menu toggle (`Escape` and click-outside support); summary cards use a `2×2` grid; the status filter expands full width; and the 6-column table remains accessible inside a horizontally scrollable region (`overflow-x: auto`) with zero page-level horizontal overflow.
