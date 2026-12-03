"""Rebuild paths.csv, the data behind the Crash & Comeback dashboard.

For each GICS-style sector (from sp500_companies.csv) this computes the equal-weighted
daily return of its member stocks (the same method as the analysis notebook), then
compounds those returns from the S&P 500 peak on 2020-02-19 (value = 1.0) through 2022-12-30.

Usage (from the repository root or from this folder):
    python covid_recovery/make_paths.py
Requires: pandas.
"""
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
PEAK = pd.Timestamp("2020-02-19")
END = pd.Timestamp("2022-12-30")

stocks = pd.concat(
    [pd.read_csv(DATA / f"sp500_stocks_{i}.csv", usecols=["date", "close", "symbol"], parse_dates=["date"])
     for i in (1, 2, 3)]
)
stocks = stocks[stocks["date"] >= "2020-01-01"].sort_values(["symbol", "date"])
stocks["ret"] = stocks.groupby("symbol")["close"].pct_change()

companies = (pd.read_csv(DATA / "sp500_companies.csv", usecols=["Symbol", "Sector"])
             .rename(columns={"Symbol": "symbol", "Sector": "sector"}))
stocks = stocks.merge(companies, on="symbol").dropna(subset=["ret"])

# equal-weighted daily sector return, then cumulative value relative to the peak close
daily = stocks.groupby(["date", "sector"])["ret"].mean().unstack()
daily = daily[(daily.index > PEAK) & (daily.index <= END)]
paths = (1 + daily).cumprod()
paths.loc[PEAK] = 1.0
paths = paths.sort_index().round(5)

out = Path(__file__).resolve().parent / "paths.csv"
paths.reset_index().rename(columns={"index": "date"}).to_csv(out, index=False)
print(f"wrote {out} ({paths.shape[0]} days x {paths.shape[1]} sectors)")
