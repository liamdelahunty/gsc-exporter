import pytest
import os
import pandas as pd
from datetime import datetime
from unittest.mock import MagicMock
from core.naming import get_output_dir, get_filename_slug

# Mock data
mock_df_data = {
    'page': ['https://example.com/p1', 'https://example.com/p2'],
    'query': ['keyword1', 'keyword2'],
    'clicks': [10, 20],
    'impressions': [100, 200],
    'ctr': [0.1, 0.1],
    'position': [1.5, 2.5],
    'date': ['2024-01-01', '2024-01-01'],
    'device': ['desktop', 'mobile'],
    'country': ['gbr', 'usa']
}

@pytest.fixture
def mock_service():
    service = MagicMock()
    service.sites().list().execute.return_value = {
        'siteEntry': [{'siteUrl': 'https://www.example.com/'}]
    }
    return service

def test_performance_analysis_report(mock_service, mocker):
    # Patch the function where it is USED
    mocker.patch('reports.performance_analysis.fetch_with_cache', return_value=pd.DataFrame(mock_df_data))
    from reports.performance_analysis import run_report
    
    site = 'https://www.example.com/'
    run_report(mock_service, site, '2024-01-01', '2024-01-31', '2023-01-01', '2023-01-31')
    
    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    csv_path = os.path.join(output_dir, f"performance-analysis-{slug}-2024-01-01-to-2024-01-31.csv")
    html_path = os.path.join(output_dir, f"performance-analysis-{slug}-2024-01-01-to-2024-01-31.html")
    
    assert os.path.exists(csv_path)
    assert os.path.exists(html_path)

def test_page_level_report(mock_service, mocker):
    mocker.patch('reports.page_level_report.fetch_with_cache', return_value=pd.DataFrame(mock_df_data))
    from reports.page_level_report import run_report
    
    site = 'https://www.example.com/'
    run_report(mock_service, site, '2024-01-01', '2024-01-31')
    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    assert os.path.exists(os.path.join(output_dir, f"page-level-report-{slug}-2024-01-01-to-2024-01-31.html"))

def test_snapshot_report(mock_service, mocker):
    mocker.patch('reports.snapshot_report.fetch_with_cache', return_value=pd.DataFrame(mock_df_data))
    from reports.snapshot_report import run_report
    
    site = 'https://www.example.com/'
    run_report(mock_service, site, '2024-01-01', '2024-01-31')
    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    assert os.path.exists(os.path.join(output_dir, f"snapshot-{slug}-2024-01-01-to-2024-01-31-report.html"))

def test_query_position_analysis_report(mock_service, mocker):
    mocker.patch('reports.query_position_analysis.fetch_with_cache', return_value=pd.DataFrame(mock_df_data))
    from reports.query_position_analysis import run_report

    site = 'https://www.example.com/'
    run_report(mock_service, site, '2026-05-01', '2026-05-31')

    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    assert os.path.exists(os.path.join(output_dir, f"query-position-analysis-{slug}-2026-05-01-to-2026-05-31.csv"))
    assert os.path.exists(os.path.join(output_dir, f"query-position-analysis-{slug}-2026-05-01-to-2026-05-31.html"))

def test_url_inspection_report(mock_service, mocker):
    # Mock the response from urlInspection().index().inspect().execute()
    mock_response = {
        'inspectionResult': {
            'indexStatusResult': {
                'verdict': 'NEUTRAL',
                'indexingState': 'INDEXED',
                'pageFetchState': 'SUCCESSFUL'
            }
        }
    }
    mock_service.urlInspection().index().inspect().execute.return_value = mock_response
    
    from reports.url_inspection_report import run_report
    
    site = 'https://www.example.com/'
    url_to_inspect = 'https://www.example.com/test-page'
    
    run_report(mock_service, site, urls=[url_to_inspect])
    
    output_dir = get_output_dir(site)
    # The filename in url_inspection_report.py uses the current date
    current_date_str = datetime.now().strftime("%Y-%m-%d")
    slug = get_filename_slug(site)
    
    csv_path = os.path.join(output_dir, f"url-inspection-{slug}-{current_date_str}.csv")
    html_path = os.path.join(output_dir, f"url-inspection-{slug}-{current_date_str}.html")
    
    assert os.path.exists(csv_path)
    assert os.path.exists(html_path)
    
    # Check CSV content
    df = pd.read_csv(csv_path)
    assert len(df) == 1
    assert df.iloc[0]['URL'] == url_to_inspect
    assert df.iloc[0]['Verdict'] == 'NEUTRAL'

def test_url_inspection_report_smart_detection(mock_service, mocker):
    # Mock available properties
    mocker.patch('reports.url_inspection_report.get_available_properties', 
                 return_value=['https://www.example.com/', 'sc-domain:example.com'])
    
    # Mock the API response
    mock_response = {
        'inspectionResult': {
            'indexStatusResult': {'verdict': 'GOOD'}
        }
    }
    mock_service.urlInspection().index().inspect().execute.return_value = mock_response
    
    from reports.url_inspection_report import run_report
    
    # Test Scenario: User provides ONLY the page URL
    inspect_url = 'https://www.example.com/subpage'
    # In the real script, this would be handled by the __main__ block logic, 
    # but we can test find_best_property directly or simulate the call.
    from reports.url_inspection_report import find_best_property
    best_prop = find_best_property(inspect_url, ['https://www.example.com/', 'sc-domain:example.com'])
    assert best_prop == 'https://www.example.com/'
    
    run_report(mock_service, best_prop, urls=[inspect_url])
    
    output_dir = get_output_dir(best_prop)
    slug = get_filename_slug(best_prop)
    assert 'www.example.com' in output_dir
    assert os.path.exists(os.path.join(output_dir, f"url-inspection-{slug}-{datetime.now().strftime('%Y-%m-%d')}.html"))

def test_daily_performance_matrix_report(mock_service, mocker):
    mocker.patch('reports.daily_performance_matrix.fetch_with_cache', return_value=pd.DataFrame(mock_df_data))
    from reports.daily_performance_matrix import run_report
    
    site = 'https://www.example.com/'
    run_report(mock_service, site, '2024-01-01', '2024-01-31', top_stories=2)
    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    clicks_csv = os.path.join(output_dir, f"daily-performance-matrix-{slug}-discover-2024-01-01-to-2024-01-31-clicks.csv")
    impressions_csv = os.path.join(output_dir, f"daily-performance-matrix-{slug}-discover-2024-01-01-to-2024-01-31-impressions.csv")
    html_path = os.path.join(output_dir, f"daily-performance-matrix-{slug}-discover-2024-01-01-to-2024-01-31.html")
    
    assert os.path.exists(clicks_csv)
    assert os.path.exists(impressions_csv)
    assert os.path.exists(html_path)

def test_head_mid_long_tail_report(mock_service, mocker):
    query_mock_data = {
        'query': [
            'example brand',                      # 2 words (Head, Brand)
            'login',                              # 1 word (Head)
            'how to manage annual leave online',  # 6 words (Long Tail)
            'statutory redundancy pay calculation', # 4 words (Mid Tail)
            'what is statutory sick pay in uk'    # 7 words (Long Tail)
        ],
        'clicks': [120, 60, 15, 3, 0],
        'impressions': [1000, 500, 300, 80, 25],
        'ctr': [0.12, 0.12, 0.05, 0.0375, 0.0],
        'position': [1.2, 1.8, 3.4, 8.5, 12.0]
    }
    site_mock_data = {
        'clicks': [250],
        'impressions': [2500],
        'ctr': [0.10],
        'position': [3.5]
    }

    def side_effect(service, site_url, start_date, end_date, dimensions=None, **kwargs):
        if dimensions == []:
            return pd.DataFrame(site_mock_data)
        return pd.DataFrame(query_mock_data)

    mocker.patch('reports.head_mid_long_tail_report.fetch_with_cache', side_effect=side_effect)
    from reports.head_mid_long_tail_report import run_report
    
    site = 'https://www.example.com/'
    start_date = '2024-01-01'
    end_date = '2024-01-31'
    summary_csv, queries_csv, html_path = run_report(mock_service, site, start_date, end_date)
    
    assert summary_csv is not None and os.path.exists(summary_csv)
    assert queries_csv is not None and os.path.exists(queries_csv)
    assert html_path is not None and os.path.exists(html_path)

    # Check anonymised data inclusion in summary CSV and HTML
    df_summary = pd.read_csv(summary_csv)
    assert 'Property Reconciliation' in df_summary['Category Type'].values
    assert 'Anonymised Queries' in df_summary['Segment'].values

    with open(html_path, 'r', encoding='utf-8') as f:
        html_content = f.read()
    assert 'Google Search Console Privacy Threshold Notice' in html_content
    assert 'Anonymised Queries' in html_content


def test_drupal_dato_top_1000_migration_report(mock_service, mocker):
    migration_mock_data = {
        'page': [
            'https://www.hr-inform.co.uk/',                                # Root homepage to ignore
            'https://www.hr-inform.co.uk/features/working-during-heatwave', # Live Dato page
            'https://www.hr-inform.co.uk/user/login',                      # Utility page to ignore
            'https://www.hr-inform.co.uk/employment-law/statutory-redundancy', # Winner for query
            'https://www.hr-inform.co.uk/news/redundancy-guide',           # Cannibalised for query
            'https://www.hr-inform.co.uk/templates/disciplinary-sample?page=2', # Stripped params & CTR Opp
            'https://www.hr-inform.co.uk/guides/maternity-rights',         # Standard candidate
            'https://www.hr-inform.co.uk/system/files/downloads/2017-09/Template%20payslips.docx' # Download document
        ],
        'query': [
            'hr inform homepage',
            'working during heatwave',
            'login hr inform',
            'statutory redundancy pay',
            'statutory redundancy pay',
            'disciplinary sample template',
            'maternity rights uk',
            'free payslip template docx'
        ],
        'clicks': [150, 50, 5, 200, 20, 3, 40, 25],
        'impressions': [2000, 400, 10, 1500, 150, 900, 500, 300],
        'ctr': [0.075, 0.125, 0.5, 0.133, 0.133, 0.0033, 0.08, 0.083],
        'position': [1.0, 2.1, 1.0, 1.5, 6.2, 5.0, 3.2, 2.2]
    }
    mocker.patch('reports.migrations.drupal_dato_top_1000_migration_report.fetch_with_cache',
                 return_value=pd.DataFrame(migration_mock_data))
    
    from reports.migrations.drupal_dato_top_1000_migration_report import run_report
    site = 'https://www.hr-inform.co.uk'
    candidates_csv, cannibal_csv, dato_csv, downloads_csv, html_path = run_report(
        mock_service, site, '2024-01-01', '2024-12-31', limit=1000
    )

    assert candidates_csv is not None and os.path.exists(candidates_csv)
    assert cannibal_csv is not None and os.path.exists(cannibal_csv)
    assert dato_csv is not None and os.path.exists(dato_csv)
    assert downloads_csv is not None and os.path.exists(downloads_csv)
    assert html_path is not None and os.path.exists(html_path)

    # Verify Candidates CSV
    df_cand = pd.read_csv(candidates_csv)
    assert 'https://www.hr-inform.co.uk/employment-law/statutory-redundancy' in df_cand['Legacy Drupal URL'].values
    # Root page, utility and live Dato pages must not be in candidates
    assert 'https://www.hr-inform.co.uk' not in df_cand['Legacy Drupal URL'].values
    assert 'https://www.hr-inform.co.uk/' not in df_cand['Legacy Drupal URL'].values
    assert 'https://www.hr-inform.co.uk/user/login' not in df_cand['Legacy Drupal URL'].values
    assert 'https://www.hr-inform.co.uk/features/working-during-heatwave' not in df_cand['Legacy Drupal URL'].values
    # Download document must be separated and not in candidates
    assert 'https://www.hr-inform.co.uk/system/files/downloads/2017-09/Template%20payslips.docx' not in df_cand['Legacy Drupal URL'].values
    # Cannibalised secondary page must not be in candidates
    assert 'https://www.hr-inform.co.uk/news/redundancy-guide' not in df_cand['Legacy Drupal URL'].values
    # Parameter should be stripped
    assert 'https://www.hr-inform.co.uk/templates/disciplinary-sample' in df_cand['Legacy Drupal URL'].values
    # CTR opportunity should be flagged
    opp_row = df_cand[df_cand['Legacy Drupal URL'] == 'https://www.hr-inform.co.uk/templates/disciplinary-sample'].iloc[0]
    assert opp_row['Is CTR Opportunity'] == True

    # Verify Cannibalised CSV
    df_cannibal = pd.read_csv(cannibal_csv)
    assert 'https://www.hr-inform.co.uk/news/redundancy-guide' in df_cannibal['Cannibalised Secondary URL (Source)'].values
    assert 'https://www.hr-inform.co.uk/employment-law/statutory-redundancy' in df_cannibal['Primary Winning URL (Target)'].values

    # Verify Dato CSV
    df_dato = pd.read_csv(dato_csv)
    assert 'https://www.hr-inform.co.uk/features/working-during-heatwave' in df_dato['Live Dato URL'].values

    # Verify Download Documents CSV
    df_down = pd.read_csv(downloads_csv)
    assert 'https://www.hr-inform.co.uk/system/files/downloads/2017-09/Template%20payslips.docx' in df_down['Document URL'].values
    assert 'DOCX' in df_down['File Type'].values
    assert 'Template payslips.docx' in df_down['Document Filename'].values

    # Verify HTML
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    assert 'Top 1,000 Drupal to Dato Migration Report' in html
    assert 'Redirect 301 /news/redundancy-guide /employment-law/statutory-redundancy' in html
    assert 'Methodology and Scoring Definitions' in html
    assert 'Comp. Score (Composite Score)' in html
    assert 'Rank Sum (Combined Rank Sum)' in html
    assert 'Tier (Tiered Allocation)' in html


def test_drupal_dato_migration_report_multi_mechanism_expanded(mock_service, mocker):
    """Verifies that the report pulls more than 1,000 rows across multiple mechanisms."""
    # 600 high-click pages (low impressions) + 600 high-impression pages (zero clicks)
    rows = []
    for i in range(600):
        rows.append({
            'page': f'https://www.hr-inform.co.uk/articles/click-leader-{i}',
            'query': f'high click query {i}',
            'clicks': 1000 - i,
            'impressions': 50,
            'ctr': 0.5,
            'position': 1.5
        })
    for j in range(600):
        rows.append({
            'page': f'https://www.hr-inform.co.uk/articles/impr-leader-{j}',
            'query': f'high impression query {j}',
            'clicks': 0,
            'impressions': 10000 - j,
            'ctr': 0.0,
            'position': 8.0
        })

    mocker.patch(
        'reports.migrations.drupal_dato_top_1000_migration_report.fetch_with_cache',
        return_value=pd.DataFrame(rows)
    )

    from reports.migrations.drupal_dato_top_1000_migration_report import run_report
    site = 'https://www.hr-inform.co.uk'
    candidates_csv, _, _, _, html_path = run_report(
        mock_service, site, '2024-01-01', '2024-12-31', limit=1000
    )

    df_cand = pd.read_csv(candidates_csv)
    # Total candidates must exceed 1,000 because both top 1,000 clicks and top 1,000 impressions are included
    assert len(df_cand) == 1200
    assert 'Clicks Rank' in df_cand.columns
    assert 'Impressions Rank' in df_cand.columns
    assert 'Method A (Composite Score)' in df_cand.columns
    assert 'Method B (Combined Rank Sum)' in df_cand.columns
    assert 'Method C (Tiered Allocation)' in df_cand.columns

    # Verify both click leaders and impression leaders are present
    assert 'https://www.hr-inform.co.uk/articles/click-leader-0' in df_cand['Legacy Drupal URL'].values
    assert 'https://www.hr-inform.co.uk/articles/impr-leader-599' in df_cand['Legacy Drupal URL'].values

    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    assert '1,200' in html


def test_download_documents_report(mock_service, mocker):
    """Verifies that the standalone download documents report extracts all file types."""
    mock_data = {
        'page': [
            'https://www.hr-inform.co.uk/downloads/sample-handbook.pdf',
            'https://www.hr-inform.co.uk/downloads/salary-grid.xlsx',
            'https://www.hr-inform.co.uk/downloads/payslip-template.docx',
            'https://www.hr-inform.co.uk/downloads/data-export.csv',
            'https://www.hr-inform.co.uk/articles/standard-article' # Not a document
        ],
        'query': [
            'sample employee handbook pdf',
            'salary grid template xlsx',
            'payslip template download docx',
            'workplace data export csv',
            'standard employment law article'
        ],
        'clicks': [85, 42, 60, 15, 200],
        'impressions': [900, 500, 800, 250, 3000],
        'ctr': [0.094, 0.084, 0.075, 0.06, 0.067],
        'position': [2.1, 3.4, 1.8, 4.2, 1.5]
    }
    mocker.patch(
        'reports.migrations.download_documents_report.fetch_with_cache',
        return_value=pd.DataFrame(mock_data)
    )

    from reports.migrations.download_documents_report import run_report
    site = 'https://www.hr-inform.co.uk'
    csv_path, html_path = run_report(
        mock_service, site, '2024-01-01', '2024-12-31'
    )

    assert csv_path is not None and os.path.exists(csv_path)
    assert html_path is not None and os.path.exists(html_path)

    df_docs = pd.read_csv(csv_path)
    # Only the 4 document assets should be present
    assert len(df_docs) == 4
    assert 'https://www.hr-inform.co.uk/downloads/sample-handbook.pdf' in df_docs['Document URL'].values
    assert 'https://www.hr-inform.co.uk/downloads/salary-grid.xlsx' in df_docs['Document URL'].values
    assert 'https://www.hr-inform.co.uk/articles/standard-article' not in df_docs['Document URL'].values

    assert 'PDF' in df_docs['File Type'].values
    assert 'XLSX' in df_docs['File Type'].values
    assert 'DOCX' in df_docs['File Type'].values
    assert 'CSV' in df_docs['File Type'].values

    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    assert 'Download Documents Audit' in html
    assert 'sample-handbook.pdf' in html

def test_monthly_summary_report_account_wide(mock_service, mocker):
    mock_summary_df = pd.DataFrame([{
        'clicks': 1500,
        'impressions': 30000,
        'ctr': 0.05,
        'position': 8.4
    }])
    mock_dim_df = pd.DataFrame([{'query': 'q1'}, {'query': 'q2'}])

    def mock_fetch(service, site_url, start_date, end_date, dimensions):
        if not dimensions:
            return mock_summary_df
        return mock_dim_df

    mocker.patch('reports.monthly_summary_report.fetch_with_cache', side_effect=mock_fetch)
    from reports.monthly_summary_report import run_report

    sites = ['sc-domain:example.com', 'https://www.example.co.uk/']
    html_path = run_report(mock_service, sites, '2026-09-01', '2026-09-30')

    assert html_path is not None
    assert os.path.exists(html_path)
    csv_path = html_path.replace('.html', '.csv')
    assert os.path.exists(csv_path)
    assert 'account-wide' in html_path

    df_out = pd.read_csv(csv_path)
    assert len(df_out) == 2
    assert 'sc-domain:example.com' in df_out['site_url'].values

    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    assert 'GSC Monthly Summary' in html
    assert 'About These Figures: Data Accuracy and Methodology' in html
    assert 'Anonymised queries' in html
    assert 'summary-table' in html
    assert '<tr style="text-align: right;">' not in html

def test_monthly_summary_report_single_site(mock_service, mocker):
    mock_summary_df = pd.DataFrame([{
        'clicks': 850,
        'impressions': 12000,
        'ctr': 0.07,
        'position': 5.2
    }])
    mock_dim_df = pd.DataFrame([{'query': 'q1'}])

    def mock_fetch(service, site_url, start_date, end_date, dimensions):
        if not dimensions:
            return mock_summary_df
        return mock_dim_df

    mocker.patch('reports.monthly_summary_report.fetch_with_cache', side_effect=mock_fetch)
    from reports.monthly_summary_report import run_report

    site = 'https://www.example.co.uk/'
    html_path = run_report(mock_service, site, '2026-09-01', '2026-09-30')

    assert html_path is not None
    assert os.path.exists(html_path)
    csv_path = html_path.replace('.html', '.csv')
    assert os.path.exists(csv_path)

    df_out = pd.read_csv(csv_path)
    assert len(df_out) == 1
    assert 'https://www.example.co.uk/' in df_out['site_url'].values

    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    assert 'GSC Monthly Summary for https://www.example.co.uk/' in html
    assert 'About These Figures: Data Accuracy and Methodology' in html
    assert 'summary-table' in html
    assert '<tr style="text-align: right;">' not in html

def test_historical_summary_report_table_alignment():
    from reports.historical_summary_report import create_historical_report

    df = pd.DataFrame([
        {'month': '2026-08', 'clicks': 1000, 'impressions': 20000, 'ctr': 0.05, 'position': 9.1, 'queries': 400, 'pages': 50},
        {'month': '2026-09', 'clicks': 1200, 'impressions': 24000, 'ctr': 0.05, 'position': 8.4, 'queries': 450, 'pages': 55},
    ])
    html = create_historical_report(df, 'Historical Performance Trend for sc-domain:example.com', 'sc-domain:example.com')
    assert 'summary-table' in html
    assert '<tr style="text-align: right;">' not in html
    assert '.summary-table th:nth-child(n+2)' in html

def test_key_performance_metrics_monthly(mock_service, mocker):
    daily_mock_data = {
        'date': ['2026-09-15', '2026-09-16', '2026-10-10', '2026-10-11'],
        'clicks': [10, 20, 30, 40],
        'impressions': [100, 200, 300, 400],
        'position': [2.5, 3.5, 4.5, 5.5],
        'ctr': [0.1, 0.1, 0.1, 0.1]
    }
    mocker.patch('reports.key_performance_metrics.fetch_with_cache', return_value=pd.DataFrame(daily_mock_data))
    from reports.key_performance_metrics import run_report

    site = 'https://www.example.co.uk/'
    html_path = run_report(mock_service, site, months=2, anchor_end_date='2026-10-31')

    assert html_path is not None
    assert os.path.exists(html_path)
    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    expected_csv = os.path.join(output_dir, f"key-metrics-{slug}-2026-10.csv")
    expected_html = os.path.join(output_dir, f"key-metrics-{slug}-2026-10.html")
    assert os.path.exists(expected_csv)
    assert os.path.exists(expected_html)

    df_out = pd.read_csv(expected_csv)
    assert 'month' in df_out.columns
    assert 'clicks' in df_out.columns
    assert len(df_out) == 2

    with open(html_path, 'r', encoding='utf-8') as f:
        content = f.read()
    assert 'Google Organic Performance Report' in content
    assert 'Monthly breakdown' in content

def test_key_performance_metrics_weekly(mock_service, mocker):
    # Create 28 days of data from 2026-10-19 (Monday) to 2026-11-15 (Sunday)
    dates = pd.date_range(start='2026-10-19', end='2026-11-15', freq='D').strftime('%Y-%m-%d').tolist()
    daily_mock_data = {
        'date': dates,
        'clicks': [10] * len(dates),
        'impressions': [100] * len(dates),
        'position': [3.0] * len(dates),
        'ctr': [0.1] * len(dates)
    }
    mock_fetch = mocker.patch('reports.key_performance_metrics.fetch_with_cache', return_value=pd.DataFrame(daily_mock_data))
    from reports.key_performance_metrics import run_report

    site = 'https://www.example.co.uk/'
    # Anchor date is Tuesday 2026-11-17; most recent completed Sunday is 2026-11-15
    html_path = run_report(mock_service, site, anchor_end_date='2026-11-17', weekly=True, weeks=4)

    assert html_path is not None
    assert os.path.exists(html_path)

    # Verify fetch called with correct Monday to Sunday dates
    mock_fetch.assert_called_once_with(mock_service, site, '2026-10-19', '2026-11-15', ['date'])

    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    expected_csv = os.path.join(output_dir, f"key-metrics-weekly-{slug}-2026-10-19-2026-11-15.csv")
    expected_html = os.path.join(output_dir, f"key-metrics-weekly-{slug}-2026-10-19-2026-11-15.html")
    assert os.path.exists(expected_csv)
    assert os.path.exists(expected_html)

    df_out = pd.read_csv(expected_csv)
    assert 'Week Commencing' in df_out.columns
    assert 'clicks' in df_out.columns
    assert 'impressions' in df_out.columns
    assert 'position' in df_out.columns
    assert 'ctr' in df_out.columns
    assert len(df_out) == 4

    # From-date only check: "YYYY-MM-DD"
    expected_weeks = [
        '2026-11-09',
        '2026-11-02',
        '2026-10-26',
        '2026-10-19'
    ]
    assert list(df_out['Week Commencing']) == expected_weeks

    # Check totals per week (7 days * 10 clicks = 70)
    assert all(df_out['clicks'] == 70)

    with open(html_path, 'r', encoding='utf-8') as f:
        content = f.read()
    assert 'Google Organic Performance Report' in content
    assert 'Weekly breakdown (4 weeks) from 2026-10-19 to 2026-11-15' in content
    assert 'Week Commencing' in content
    assert '2026-11-09' in content

def test_key_performance_metrics_weekly_8_weeks(mock_service, mocker):
    # Create 56 days of data from 2026-09-21 (Monday) to 2026-11-15 (Sunday)
    dates = pd.date_range(start='2026-09-21', end='2026-11-15', freq='D').strftime('%Y-%m-%d').tolist()
    daily_mock_data = {
        'date': dates,
        'clicks': [5] * len(dates),
        'impressions': [50] * len(dates),
        'position': [4.0] * len(dates),
        'ctr': [0.1] * len(dates)
    }
    mock_fetch = mocker.patch('reports.key_performance_metrics.fetch_with_cache', return_value=pd.DataFrame(daily_mock_data))
    from reports.key_performance_metrics import run_report

    site = 'https://app.croneri.co.uk'
    html_path = run_report(mock_service, site, anchor_end_date='2026-11-15', weekly=True, weeks=8)

    assert html_path is not None
    assert os.path.exists(html_path)

    # Verify fetch called with 8 full weeks (2026-09-21 to 2026-11-15)
    mock_fetch.assert_called_once_with(mock_service, site, '2026-09-21', '2026-11-15', ['date'])

    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    assert slug == 'app-croneri-co-uk'
    expected_csv = os.path.join(output_dir, "key-metrics-weekly-app-croneri-co-uk-2026-09-21-2026-11-15.csv")
    expected_html = os.path.join(output_dir, "key-metrics-weekly-app-croneri-co-uk-2026-09-21-2026-11-15.html")
    assert os.path.exists(expected_csv)
    assert os.path.exists(expected_html)

    df_out = pd.read_csv(expected_csv)
    assert 'Week Commencing' in df_out.columns
    assert len(df_out) == 8
    assert df_out.iloc[0]['Week Commencing'] == '2026-11-09'
    assert df_out.iloc[-1]['Week Commencing'] == '2026-09-21'


def test_weekly_search_type_performance_report(mock_service, mocker):
    dates = pd.date_range(start='2026-10-19', end='2026-11-15', freq='D').strftime('%Y-%m-%d').tolist()

    def mock_fetch(service, site_url, start_date, end_date, dimensions, search_type):
        if search_type == 'web':
            return pd.DataFrame({
                'date': dates,
                'clicks': [10] * len(dates),
                'impressions': [100] * len(dates)
            })
        elif search_type == 'discover':
            return pd.DataFrame({
                'date': dates,
                'clicks': [5] * len(dates),
                'impressions': [50] * len(dates)
            })
        elif search_type == 'news':
            return pd.DataFrame({
                'date': dates,
                'clicks': [2] * len(dates),
                'impressions': [20] * len(dates)
            })
        return pd.DataFrame()

    mocker.patch('reports.weekly_search_type_performance_report.fetch_with_cache', side_effect=mock_fetch)
    from reports.weekly_search_type_performance_report import run_report

    site = 'https://www.example.co.uk/'
    start_date = '2026-10-19'
    end_date = '2026-11-15'

    html_path = run_report(mock_service, site, start_date, end_date)

    assert html_path is not None
    assert os.path.exists(html_path)

    output_dir = get_output_dir(site)
    slug = get_filename_slug(site)
    expected_csv = os.path.join(output_dir, f"weekly-search-type-performance-{slug}-{start_date}-to-{end_date}.csv")
    expected_html = os.path.join(output_dir, f"weekly-search-type-performance-{slug}-{start_date}-to-{end_date}.html")

    assert os.path.exists(expected_csv)
    assert os.path.exists(expected_html)

    df_out = pd.read_csv(expected_csv)
    assert 'week' in df_out.columns
    assert 'web_clicks' in df_out.columns
    assert 'web_impressions' in df_out.columns
    assert 'web_ctr' in df_out.columns
    assert 'discover_clicks' in df_out.columns
    assert 'discover_impressions' in df_out.columns
    assert 'news_clicks' in df_out.columns
    assert 'total_clicks' in df_out.columns
    assert 'total_impressions' in df_out.columns
    assert 'total_ctr' in df_out.columns

    # 4 weeks of data
    assert len(df_out) == 4
    # Expected weeks descending
    expected_weeks = ['2026-11-09', '2026-11-02', '2026-10-26', '2026-10-19']
    assert list(df_out['week']) == expected_weeks

    # Total clicks per week: (10 web + 5 discover + 2 news) * 7 days = 119
    assert all(df_out['total_clicks'] == 119)
    assert all(df_out['web_clicks'] == 70)
    assert all(df_out['discover_clicks'] == 35)
    assert all(df_out['news_clicks'] == 14)

    with open(html_path, 'r', encoding='utf-8') as f:
        content = f.read()
    assert 'Weekly Search Type Performance for https://www.example.co.uk/' in content
    assert 'Performance Overview' in content
    assert 'Weekly Data Table' in content
    assert 'Week Commencing' in content
    assert '2026-11-09' in content
    assert 'performanceChart' in content
    assert 'clicksStackedChart' in content
    assert 'impressionsStackedChart' in content







