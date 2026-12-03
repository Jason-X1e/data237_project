# data237_project

Project summary: 

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Repository structure: 


~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
How to run: 


~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Contribution statements: 

    David Du:
    Jason Xie:
    John Zhao:
    Jules Ruiz:
    

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Interactive dashboard: "COVID-19: crash and comeback by sector" (`covid_recovery/`)

An interactive D3 companion to the notebook. It shows how each of the 11 sectors fell
in the COVID crash and how long each took to get back to its pre-crash level.

Files:
    covid_recovery/index.html    page layout and styles
    covid_recovery/recovery.js   D3 code (bar race, time-underwater chart, shared date)
    covid_recovery/paths.csv     each sector's equal-weighted value, relative to its
                                 Feb 19, 2020 close (= 1.0), daily through 2022-12-30
    covid_recovery/make_paths.py rebuilds paths.csv from the raw stock data

What it shows:
    Left panel: each sector's value vs. its Feb 19, 2020 level (red = still below,
    green = above), re-sorted every day.
    Right panel: one bar per sector from the crash to the day it got back to even
    (darker = deeper crash). The dashed line marks the Mar 23, 2020 market bottom.
    Press Play, drag the slider, or click/drag on the right panel to move through time.
    Hover a sector to highlight it in both panels.

How to run it locally:
    1. Clone the repository and open a terminal in it.
    2. Start a local web server in the dashboard folder (needed so the browser can
       load paths.csv; double-clicking index.html will not work):

           cd covid_recovery
           python3 -m http.server 8000

    3. Open http://localhost:8000 in a browser (Chrome or Safari).
    4. Press Ctrl+C in the terminal to stop the server.
    The page loads D3 v7 from https://d3js.org, so it needs an internet connection.

(Optional) Regenerating paths.csv:
    paths.csv is already included. To rebuild it from the raw data, run this from the
    repository root with Python 3 and pandas installed:

           python3 covid_recovery/make_paths.py

    It reads sp500_stocks_1.csv, sp500_stocks_2.csv, sp500_stocks_3.csv and
    sp500_companies.csv (all in the repository root).

Method notes:
    Sector value = equal-weighted average of its members' daily returns (the same method
    as the notebook), compounded from the S&P 500 peak on 2020-02-19. "Back to even" =
    the first trading day after the sector's low at which its value is at or above 1.0.

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

