# data237_project

Project summary: 

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Repository structure: 

    DATA237_Project.ipynb   analysis notebook (all static charts and findings)
    data/                   raw data: S&P 500 companies, index, constituents, daily stock
                            prices (split into 3 files to stay under GitHub's size limit)
    covid_recovery/         interactive D3 dashboard (index.html, recovery.js) plus
                            paths.csv (its data) and make_paths.py (rebuilds paths.csv)

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
How to run: 

    Setup (Python 3.12 recommended):

        git clone https://github.com/Jason-X1e/data237_project.git
        cd data237_project
        pip install pandas altair vega_datasets jupyter

    1. Notebook: run from the repository root so the data/ paths resolve.

        jupyter notebook DATA237_Project.ipynb      (Run All; internet needed for the map)

    2. Dashboard: serve the folder, then open http://localhost:8000
       (D3 loads from the internet; double-clicking index.html will not work).

        cd covid_recovery
        python3 -m http.server 8000                 (Ctrl+C to stop)

    3. Optional: rebuild the dashboard data (paths.csv is already included).

        python3 covid_recovery/make_paths.py        (run from the repository root)

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Contribution statements: 

    David Du:
    Jason Xie:
    John Zhao:
    Jules Ruiz:
    

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
