# data237_project

data237_project is a data-visualization analysis of S&P 500 sector performance around COVID-19. Using daily prices for current S&P 500 constituents, we build equal-weighted sector baskets and study how sector returns and rankings differed before, during, and after the COVID period.

The repository combines a literate Altair notebook, [`DATA237_Project.ipynb`](DATA237_Project.ipynb), with an interactive D3 dashboard in [`covid_recovery/`](covid_recovery/) that shows how fast each sector fell and recovered in the 2020 crash.

## Research goals

- Compare annualized returns and relative ranks for 11 sectors across four windows: pre-COVID (2017–2019), COVID (2020–2021), post-COVID (2022–2024), and extended post-COVID (2022–2026).
- Identify which sectors gained or lost leadership, and whether the changes lasted.
- Show how deep each sector fell in the 2020 crash and how long it took to get back to its pre-crash level.
- Explain every analysis and design choice so the results can be reproduced and defended.

All findings are descriptive comparisons of selected periods. They do not show that COVID caused the differences, because interest rates, energy prices, inflation, and other developments changed over the same years.

## Repository structure

```text
data237_project/
├── DATA237_Project.ipynb   # Analysis notebook: cleaning, charts, findings, limitations
├── data/                   # Raw data (stock prices split into 3 files for GitHub's size limit)
│   ├── sp500_companies.csv
│   ├── sp500_constituents_wiki.csv
│   ├── sp500_index.csv
│   └── sp500_stocks_{1,2,3}.csv
├── covid_recovery/         # Interactive D3 dashboard
│   ├── index.html          # Page layout and styles
│   ├── recovery.js         # D3 code: recovery race, time-underwater chart, shared date
│   ├── paths.csv           # Dashboard data: sector value relative to Feb 19, 2020
│   └── make_paths.py       # Rebuilds paths.csv from data/
└── README.md
```

## Data sources

Inputs include:

- `sp500_companies.csv` (502 rows): a Yahoo Finance snapshot of current constituents, with sector, headquarters location, market cap, and index weight;
- `sp500_stocks_1.csv`, `sp500_stocks_2.csv`, and `sp500_stocks_3.csv` (about 2.95 million rows): daily prices for each constituent;
- `sp500_index.csv` (24,824 rows): the daily level of the S&P 500 index itself;
- `sp500_constituents_wiki.csv`: Wikipedia's constituents table, used to add the date each company joined the index.

Raw data is kept in `data/` and is never modified. All cleaning and derived tables are created in code, in the notebook or in `make_paths.py`.

## Common data conventions

Price and company records are joined on a normalized ticker field:

```text
symbol, date, close, sector, state, country, date_added
```

Column names are lowercased so the companies and stocks tables join on `symbol`, and share-class tickers are normalized (`BRK.B` to `BRK-B`). Wikipedia dates are left-joined, so all 502 companies are kept and 460 have a join date. 460 of 502 securities have usable price data, and every sector has at least 75% of its members covered.

Returns are computed per stock with `groupby('symbol').pct_change()` before averaging, so the jump between two different tickers is never counted as a return. A sector's daily return is the simple average of its members' returns (equal-weighted, rebalanced daily), compounded into a growth index that starts at 1.

## Analyses

### Sector returns and rankings across COVID periods

Measure each sector's cumulative return in each window, annualize it as (1 + cumulative)^(252 / trading days) − 1 so windows of different lengths are comparable, and rank sectors within each period (1 = highest annualized return). The pre- and post-COVID windows are both three years long so the comparison is fair, and the extended window overlaps the post-COVID window on purpose as a robustness check.

Key visualizations are a sector rank bump chart, a diverging bar chart of rank change from pre- to post-COVID, and a before/after scatterplot of annualized returns.

### Crash and recovery dashboard

Show each sector's value relative to its market-peak level on Feb 19, 2020, re-sorted every day (left), and how long each sector stayed below that level (right). "Back to even" is the first trading day after a sector's low at which its value is at or above 1.0. Press Play, drag the slider, or click the timeline; hover a sector to highlight it in both panels.

## Main findings

- Energy had the biggest rise, from last (#11) before COVID to first (#1) after it.
- Healthcare had the biggest fall, from #2 to #9.
- Technology stayed near the top (#1, then #2), but every sector except Energy had a lower annualized return in 2022–2024 than in 2017–2019.
- Extending the post-COVID window through October 2026 left much of the ordering unchanged.

## Reproducibility principles

- Keep raw data in `data/` separate from derived outputs.
- Compute returns within each stock before aggregating to sectors.
- Use the same sector method (equal-weighted, rebalanced daily) in the notebook and the dashboard.
- Explain the encoding, color, and scale choices for each key chart in the notebook.
- Treat the extended post-COVID window as a sensitivity check, not independent confirmation.
- Use descriptive language, not causal language.

Known limitations:

- Survivorship bias: baskets use today's constituents for the whole history, so companies that left the index are missing. The results describe current constituents, not the historical index.
- Coverage: some securities have shorter histories, so the number of stocks in each daily basket changes over time.

## Getting started & Workflow

Requires Python 3 (the notebook was run with 3.12). To reproduce everything:

1. Clone the repository and install the packages.

   ```bash
   git clone https://github.com/Jason-X1e/data237_project.git
   cd data237_project
   pip install pandas altair vega_datasets jupyter
   ```

2. Run the notebook from the repository root so the `data/` paths resolve (internet is needed to render the map).

   ```bash
   jupyter notebook DATA237_Project.ipynb
   ```

3. Run the dashboard. It must be served, because double-clicking `index.html` will not load the data. Then open <http://localhost:8000> (D3 loads from the internet) and press Ctrl+C to stop.

   ```bash
   cd covid_recovery
   python3 -m http.server 8000
   ```

4. Optionally rebuild the dashboard data (`paths.csv` is already included). Run this from the repository root.

   ```bash
   python3 covid_recovery/make_paths.py
   ```

### Contribution statements

**David Du**

- Add contribution

**Jason Xie**

- Add contribution

**John Zhao**

- Add contribution

**Jules Ruiz**

- Add contribution
