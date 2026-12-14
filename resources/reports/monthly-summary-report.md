# Monthly Summary Report

Generates a summary report of Google Search Console performance data for various date ranges across a single property, a plain-text list of properties, or all accessible properties in the account.
Adapted for the modular GSC Exporter.

---

## Command Line Usage

### Standard Examples
```bash
# Single property
python reports/monthly_summary_report.py <site_url> --last-month

# Account-wide across all accessible GSC properties
python reports/monthly_summary_report.py --account-wide --last-month

# Curated list of properties from a plain-text file
python reports/monthly_summary_report.py --sites-file site-lists/core.txt --last-month
```

### Argument Reference
* **`site_url`** *(optional positional)*: The GSC property URL (e.g. `sc-domain:example.com` or `https://example.com/`).
* **`--start-date YYYY-MM-DD`**: Specify a custom start date for the analysis.
* **`--end-date YYYY-MM-DD`**: Specify a custom end date.
* **`--last-month`**: Automatically run the report for the last complete calendar month.
* **`--last-7-days`**: Run for the last 7 full days of available data.

### Optional Arguments

* **`--account-wide` / `--all-sites`**: Run the report account-wide across all accessible GSC properties.
* **`--sites-file`**: Plain-text file with one site URL per line (ignores blank lines and `#` comments). Does not read `config/properties.json` directly.

---

## Expected Output Files

This report generates the following files in the output directory:

* **Single property**:
  * `output/<domain>/monthly-summary-report-<slug>-<start_date>-to-<end_date>.csv` (CSV dataset)
  * `output/<domain>/monthly-summary-report-<slug>-<start_date>-to-<end_date>.html` (HTML report)
* **Account-wide / `--sites-file`**:
  * `output/account/monthly-summary-report-account-wide-<start_date>-to-<end_date>.csv` (CSV dataset)
  * `output/account/monthly-summary-report-account-wide-<start_date>-to-<end_date>.html` (HTML report)

---

## How to Interpret the Monthly Summary Report

### 1. Core Metrics
* **Property**: The canonical GSC property URL (sorted by root domain with `sc-domain:` first, then `www.`, then subdomains, ordered by clicks descending).
* **Total Clicks**: Unfiltered total clicks from Google Web Search results to the property.
* **Impressions**: Unfiltered total Web Search impressions across all queries and pages.
* **CTR (Click-Through Rate)**: The percentage of impressions that resulted in a click (`Total Clicks / Impressions`).
* **Avg. Position**: Average ranking position across organic impressions. Lower numbers (closer to 1) are better.
* **# Queries**: Count of unique visible (non-anonymised) queries that generated impressions.
* **# Pages**: Count of unique landing URLs that received Web Search visibility.

### 2. Data Accuracy and Methodology
To maximise accuracy within Google Search Console API limits, this report fetches headline totals (`[]`), unique queries (`['query']`), and unique pages (`['page']`) via three separate API requests. An explanatory summary of these points is also printed at the bottom of every generated HTML report:

* **Why `# Pages` is typically higher than in other reports**: Reports that pull combined `['query', 'page']` dimensions (such as `page_level_report.py` or `queries_pages_analysis.py`) trigger Google's query privacy threshold across the whole dataset, dropping pages whose traffic came solely from anonymised queries. Fetching `['page']` independently avoids this filtering and gives a more complete page count.
* **Anonymised queries**: Even with `['query']` fetched separately, Google omits very rare or sensitive queries for privacy reasons. `# Queries` reflects visible (non-anonymised) queries, whereas `Total Clicks` and `Impressions` (fetched without dimensions) include anonymised traffic.
* **Web search scope**: Figures cover standard Google Web Search (`search_type='web'`) only and exclude Discover, Google News, Image, and Video traffic.
* **API row limits**: Although the script paginates without an artificial row cap, Google's Search Analytics API can cap rows returned for a single month on very large properties (commonly around 50,000 rows per request), which may understate `# Queries` or `# Pages` on high-volume sites.
* **Shared local cache**: Cache keys in `core/cache.py` do not include `max_rows`. If a capped migration report previously cached a truncated `['page']` file for the same property and month, warm the cache with `utilities/cache_warmer.py` (which leaves single-dimension fetches uncapped) to refresh full counts.

---

## Recommendations and Best Practices

1. **Warm the Cache First**: Run `python utilities/cache_warmer.py --file site-lists/sites.txt` to populate uncapped single-dimension GSC data locally before executing batch or account-wide summaries.
2. **Frequency**: Generate this report monthly to identify seasonal trends, feed `historical_summary_report.py`, and monitor organic visibility performance.
3. **Bespoke Branding**: Custom logo, primary colours, and support links can be configured in `config/branding.json`.
