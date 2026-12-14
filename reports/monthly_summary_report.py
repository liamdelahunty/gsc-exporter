"""
Generates a summary report of Google Search Console performance data for various date ranges.
Adapted for the modular GSC Exporter.
"""
import os
import sys
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
import pandas as pd
from datetime import datetime, date, timedelta
from dateutil.relativedelta import relativedelta
from urllib.parse import urlparse
from core.naming import get_output_dir, get_filename_slug
from core.cache import fetch_with_cache
from core.date_utils import parse_standard_date_args
from jinja2 import Environment, FileSystemLoader

def get_sort_key(site_url):
    """Creates a sort key for a site URL."""
    if site_url.startswith('sc-domain:'):
        root_domain = site_url.replace('sc-domain:', '')
        order = 0
        subdomain = ''
    else:
        netloc = urlparse(site_url).netloc
        parts = netloc.split('.')
        if len(parts) > 2 and parts[-2] in ['co', 'com', 'org', 'net', 'gov', 'edu'] and len(parts[-3]) > 2:
            root_domain = '.'.join(parts[-3:])
        elif len(parts) > 2:
            root_domain = '.'.join(parts[-2:])
        else:
            root_domain = netloc
        if netloc.startswith('www.'):
            order = 1
            subdomain = ''
        else:
            order = 2
            subdomain = netloc.split('.')[0]
    return (root_domain, order, subdomain)

def create_summary_report_html(df, report_title, date_range_str, site_url=None):
    """Generates a summary HTML report from a DataFrame using a Jinja2 template."""

    report_df = df.copy()
    report_df['sort_key'] = report_df['site_url'].apply(get_sort_key)
    report_df = report_df.sort_values(by=['sort_key', 'clicks'], ascending=[True, False]).drop(columns=['sort_key'])

    # Format numbers
    report_df['clicks'] = report_df['clicks'].apply(lambda x: f"{x:,.0f}")
    report_df['impressions'] = report_df['impressions'].apply(lambda x: f"{x:,.0f}")
    report_df['ctr'] = report_df['ctr'].apply(lambda x: f"{x:.2%}")
    report_df['position'] = report_df['position'].apply(lambda x: f"{x:,.2f}")
    if 'queries' in report_df.columns:
        report_df['queries'] = report_df['queries'].apply(lambda x: f"{x:,.0f}")
    if 'pages' in report_df.columns:
        report_df['pages'] = report_df['pages'].apply(lambda x: f"{x:,.0f}")

    report_df = report_df.rename(columns={
        'site_url': 'Property',
        'clicks': 'Total Clicks',
        'impressions': 'Impressions',
        'ctr': 'CTR',
        'position': 'Avg. Position',
        'queries': '# Queries',
        'pages': '# Pages'
    })

    cols = ['Property', 'Total Clicks', 'Impressions', 'CTR', 'Avg. Position']
    if '# Queries' in report_df.columns: cols.append('# Queries')
    if '# Pages' in report_df.columns: cols.append('# Pages')
    report_df = report_df[cols]

    table_html = report_df.to_html(
        classes="table table-striped table-hover summary-table",
        index=False,
        border=0
    ).replace('<tr style="text-align: right;">', '<tr>')

    table_styles_html = """
    <style>
        .summary-table th,
        .summary-table td {
            text-align: left;
        }
        .summary-table th:nth-child(n+2),
        .summary-table td:nth-child(n+2) {
            text-align: right;
            font-variant-numeric: tabular-nums;
        }
    </style>
    """

    accuracy_notes_html = """
    <section class="card mt-4 border-secondary-subtle">
        <div class="card-header bg-light">
            <h2 class="h6 mb-0">About These Figures: Data Accuracy and Methodology</h2>
        </div>
        <div class="card-body small text-secondary">
            <p class="mb-2">To maximise accuracy within Google Search Console (GSC) API limits, this report retrieves each metric group using separate API requests rather than a single combined query:</p>
            <ul class="mb-2">
                <li><strong>Total Clicks, Impressions, CTR, and Avg. Position:</strong> Fetched with no dimensions (property-level totals). These represent unfiltered Google Web Search totals and include clicks and impressions from anonymised queries.</li>
                <li><strong># Queries and # Pages:</strong> Fetched independently using single-dimension requests (<code>['query']</code> and <code>['page']</code>). Because <code># Pages</code> is fetched without the <code>query</code> dimension, it avoids GSC query privacy filtering and typically reports a higher, more complete page count than reports that combine <code>['query', 'page']</code> (such as the Page-Level Report or Queries and Pages Analysis).</li>
            </ul>
            <p class="mb-2"><strong>Known limitations to bear in mind:</strong></p>
            <ul class="mb-0">
                <li><strong>Anonymised queries:</strong> Google Search Console omits very rare or sensitive queries from API responses for privacy reasons. As a result, <code># Queries</code> reflects the count of visible (non-anonymised) queries rather than every query searched.</li>
                <li><strong>Web search scope:</strong> Figures cover standard Google Web Search only (<code>search_type='web'</code>) and exclude Discover, Google News, Image, and Video traffic.</li>
                <li><strong>API row limits:</strong> Although this report paginates without an artificial row cap, Google's Search Analytics API can cap rows returned for a single month on very large properties (commonly around 50,000 rows per request), which may understate <code># Queries</code> or <code># Pages</code> on high-volume sites.</li>
                <li><strong>Shared local cache:</strong> Cached responses are shared across reports. If a capped migration report previously cached a truncated <code>['page']</code> file for the same property and month, warm the cache with <code>utilities/cache_warmer.py</code> (uncapped for single dimensions) to refresh full counts.</li>
            </ul>
        </div>
    </section>
    """

    template_loader = FileSystemLoader('resources')
    env = Environment(loader=template_loader)
    template = env.get_template('report-blank.html')

    html_output = template.render(
        title=report_title,
        report_name=report_title,
        domain_name=site_url if site_url else "Account Summary", # Use site_url if available, else "Account Summary"
        date_range=date_range_str,
        main_content=f'{table_styles_html}<div class="table-responsive">{table_html}</div>{accuracy_notes_html}'
    )

    return html_output

def run_report(service, sites, start_date, end_date, report_label=None):
    """Executes the monthly summary report for a list of sites."""
    if isinstance(sites, str):
        sites = [sites]

    print(f"Running Monthly Summary Report for {len(sites)} sites ({start_date} to {end_date})...")

    all_data = []
    for site_url in sites:
        print(f"  - Processing {site_url}...")
        # Get overall totals
        df_totals = fetch_with_cache(service, site_url, start_date, end_date, [])
        if not df_totals.empty:
            row = df_totals.iloc[0].to_dict()
            # Get unique query and page counts
            df_queries = fetch_with_cache(service, site_url, start_date, end_date, ['query'])
            df_pages = fetch_with_cache(service, site_url, start_date, end_date, ['page'])
            row['queries'] = len(df_queries)
            row['pages'] = len(df_pages)
            row['site_url'] = site_url
            row['month'] = start_date[:7] # Add month column for historical report
            all_data.append(row)

    if not all_data:
        print("No data found for the given sites and period.")
        return None

    df = pd.DataFrame(all_data)

    # Define Output Paths
    if len(sites) == 1:
        output_dir = get_output_dir(sites[0])
        slug = get_filename_slug(sites[0])
        label = slug
        report_site_url = sites[0]
    else:
        output_dir = os.path.join('output', 'account')
        label = report_label if report_label else "account-wide"
        report_site_url = None

    os.makedirs(output_dir, exist_ok=True)
    file_prefix = f"monthly-summary-report-{label}-{start_date}-to-{end_date}"
    csv_path = os.path.join(output_dir, f"{file_prefix}.csv")
    html_path = os.path.join(output_dir, f"{file_prefix}.html")

    df.to_csv(csv_path, index=False, encoding='utf-8')

    report_title = f"GSC Monthly Summary"
    if len(sites) == 1: report_title += f" for {sites[0]}"

    html_content = create_summary_report_html(df, report_title, f"{start_date} to {end_date}", report_site_url)
    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(html_content)

    print(f"CSV saved to: {csv_path}")
    print(f"HTML saved to: {html_path}")
    return html_path

if __name__ == '__main__':
    import argparse
    from core.client import get_gsc_service, get_available_properties

    parser = argparse.ArgumentParser(description='Run a monthly summary report.')
    parser.add_argument('site_url', nargs='?', help='The URL of the site to analyse.')
    parser.add_argument('--sites-file', help='Text file with site URLs.')
    parser.add_argument('--account-wide', '--all-sites', action='store_true', help='Run the report account-wide across all accessible GSC properties.')
    parser.add_argument('--start-date', help='Start date (YYYY-MM-DD).')
    parser.add_argument('--end-date', help='End date (YYYY-MM-DD).')
    parser.add_argument('--last-7-days', action='store_true', help='Run for the last 7 available days.')
    parser.add_argument('--last-month', action='store_true', help='Run for the last calendar month.')

    args = parser.parse_args()

    service = get_gsc_service()
    if not service:
        sys.exit(1)

    sites = []
    if args.sites_file:
        with open(args.sites_file, 'r') as f:
            sites = [line.strip() for line in f if line.strip() and not line.strip().startswith('#')]
    elif args.account_wide:
        sites = get_available_properties(service)
    elif args.site_url:
        sites = [args.site_url]
    else:
        parser.print_help()
        sys.exit(1)

    if not sites:
        print("No sites provided to process.")
        sys.exit(1)

    anchor_site = args.site_url if args.site_url else sites[0]
    start_date, end_date = parse_standard_date_args(args, service, anchor_site)
    run_report(service, sites, start_date, end_date)