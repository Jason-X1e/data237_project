# Crash and Recovery: S&P 500 Sector Performance through COVID-19

## Project summary

How did S&P 500 sector returns and rankings differ before, during, and after COVID-19, and how quickly did each sector recover from the 2020 crash? Using daily prices for current S&P 500 constituents, we build equal-weighted sector baskets, compare annualized returns and ranks across four windows (pre-COVID, COVID, post-COVID, and extended post-COVID), and measure each sector's crash depth and time to recover. We present the results in an ipython notebook, [`DATA237_Project.ipynb`](DATA237_Project.ipynb), and an interactive D3 dashboard, [`covid_recovery/`](covid_recovery/). Note that these are descriptive comparisons and do not show that COVID caused the differences.

## Data sources

Inputs include:

- `sp500_companies.csv` (502 rows): a Yahoo Finance snapshot of current constituents, with sector, headquarters location, market cap, and index weight;
- `sp500_stocks_1.csv`, `sp500_stocks_2.csv`, and `sp500_stocks_3.csv` (about 2.95 million rows): daily prices for each constituent;
- `sp500_index.csv` (24,824 rows): the daily level of the S&P 500 index itself;
- `sp500_constituents_wiki.csv`: Wikipedia's constituents table, used to add the date each company joined the index.

Raw data is kept in `data/` and is never modified. All cleaning and derived tables are created in code, in the notebook or in `make_paths.py`.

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
├── figures/                # Figures used in final presentation
│   ├── chart0.png
│   ├── chart1.png
│   ├── chart2.png
│   └── chart3.png
└── README.md
```

## How to run

Requires Python 3 (the notebook was run with 3.12). To reproduce everything:

1. Clone the repository and install the packages.

   ```bash
   git clone https://github.com/Jason-X1e/data237_project.git
   cd data237_project
   pip install pandas altair vega_datasets jupyter
   ```

2. Run the notebook from the repository root so the `data/` paths resolve.

   ```bash
   jupyter notebook DATA237_Project.ipynb
   ```

3. Run the dashboard, then open <http://localhost:8000> and press Ctrl+C to stop.

   ```bash
   cd covid_recovery
   python3 -m http.server 8000
   ```

4. Optionally, rebuild the dashboard data (`paths.csv` is already included) by running this from the repository root.

   ```bash
   python3 covid_recovery/make_paths.py
   ```

### Contribution statements

**David Du**

- Developed the conclusions, implications, and limitations, with matching slides for presentation. Refined the notebook’s narrative and methodological explanations, and integrated the latest data-loading and plot updates.

**Jules Ruiz**

- Built the interactive crash-and-recovery dashboard (`covid_recovery/`, including `make_paths.py`) and added the Background chart to the notebook (section 3d), alongside wroting the motivation portion of the notebook and presentation.

**Jason Xie**

- Came up with ideas of the findings and wrote the findings: interpreted the sector rank table, bump chart, rank-change bars, and before/after scatterplot, and wrote the matching notebook text and slides. Created performance dataframe and developed data analysis (summary table) showing sectors' rank changes from different time periods.

**John Zhao**

- Developed the approach: cleaned and merged the four datasets, made preliminary visualizations, made most of the markdown cells and plot annotations, made small accessibility/visability plot changes, and wrote the matching notebook text and slides.
