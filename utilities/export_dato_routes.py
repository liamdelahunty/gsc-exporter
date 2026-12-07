"""
Utility to export DatoCMS route lists (JSON) into CSV, HTML, and plain TXT formats.
"""
import os
import sys
import json
import argparse
from collections import Counter
from datetime import datetime
import pandas as pd
from jinja2 import Environment

# Add parent directory to sys.path to allow importing core
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from core.naming import get_output_dir, get_filename_slug

HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ page_title }}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body { font-size: 0.9rem; }
        .table th { background-color: #f8f9fa; position: sticky; top: 0; z-index: 10; }
        .text-break-all { word-break: break-all; }
        .table-responsive { max-height: calc(100vh - 170px); }
        .filter-btn.active { background-color: #495057; color: #fff; border-color: #495057; }
    </style>
</head>
<body class="bg-light">
    <div class="container-fluid py-3">
        <header class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
            <div>
                <h1 class="h4 mb-0">{{ page_title }}</h1>
                <div class="text-muted small mt-1">Domain: <strong>{{ domain }}</strong> &bull; Total Routes: <strong>{{ routes|length }}</strong> &bull; Source: <code>{{ source_file }}</code></div>
            </div>
            <div class="text-muted small">Generated on {{ generation_date }}</div>
        </header>

        <!-- Filters Toolbar -->
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div class="btn-group btn-group-sm flex-wrap" role="group" id="filterButtonGroup">
                <button type="button" class="btn btn-outline-secondary filter-btn active" data-filter="all">All ({{ filter_counts.all }})</button>
                <button type="button" class="btn btn-outline-secondary filter-btn" data-filter="missing_title">Missing Title ({{ filter_counts.missing_title }})</button>
                <button type="button" class="btn btn-outline-secondary filter-btn" data-filter="duplicate_title">Duplicate Title ({{ filter_counts.duplicate_title }})</button>
                <button type="button" class="btn btn-outline-secondary filter-btn" data-filter="missing_meta_description">Missing Meta Description ({{ filter_counts.missing_meta_description }})</button>
                <button type="button" class="btn btn-outline-secondary filter-btn" data-filter="duplicate_meta_description">Duplicate Meta Description ({{ filter_counts.duplicate_meta_description }})</button>
                <button type="button" class="btn btn-outline-secondary filter-btn" data-filter="missing_canonical">Missing Canonical ({{ filter_counts.missing_canonical }})</button>
                <button type="button" class="btn btn-outline-secondary filter-btn" data-filter="differing_canonical">Differing Canonical ({{ filter_counts.differing_canonical }})</button>
            </div>
            <div class="d-flex align-items-center gap-2">
                <input type="text" id="searchInput" class="form-control form-control-sm" placeholder="Filter by keyword..." style="width: 220px;">
                <span id="routeCountBadge" class="text-muted small text-nowrap">Showing {{ routes|length }} of {{ routes|length }}</span>
            </div>
        </div>

        <div class="table-responsive bg-white rounded border">
            <table class="table table-sm table-striped table-hover align-middle mb-0" id="routesTable">
                <thead>
                    <tr>
                        <th style="width: 25%;">URL</th>
                        <th style="width: 20%;">SEO Title</th>
                        <th style="width: 25%;">SEO Description</th>
                        <th style="width: 15%;">Canonical URL</th>
                        <th style="width: 5%;">Index</th>
                        <th style="width: 5%;">Status</th>
                        <th style="width: 5%;">Published</th>
                    </tr>
                </thead>
                <tbody>
                    {% for row in routes %}
                    <tr class="route-row"
                        data-missing-title="{{ 'true' if row.missing_title else 'false' }}"
                        data-duplicate-title="{{ 'true' if row.duplicate_title else 'false' }}"
                        data-missing-meta-description="{{ 'true' if row.missing_meta_description else 'false' }}"
                        data-duplicate-meta-description="{{ 'true' if row.duplicate_meta_description else 'false' }}"
                        data-missing-canonical="{{ 'true' if row.missing_canonical else 'false' }}"
                        data-differing-canonical="{{ 'true' if row.differing_canonical else 'false' }}">
                        <td class="text-break-all">
                            <a href="{{ row.url }}" target="_blank" rel="noopener noreferrer">{{ row.url }}</a>
                            {% if row.route != row.url %}
                            <div class="text-muted small">{{ row.route }}</div>
                            {% endif %}
                        </td>
                        <td>{{ row.seo_title or '-' }}</td>
                        <td class="small">{{ row.seo_description or '-' }}</td>
                        <td class="text-break-all small">
                            {% if row.canonical_url %}
                            <a href="{{ row.canonical_url }}" target="_blank" rel="noopener noreferrer">{{ row.canonical_url }}</a>
                            {% else %}
                            <span class="text-muted">-</span>
                            {% endif %}
                        </td>
                        <td>{{ "index" if row.index else "noindex" }}</td>
                        <td>{{ row.status or '-' }}</td>
                        <td class="small text-nowrap">{{ row.published_at_formatted or '-' }}</td>
                    </tr>
                    {% endfor %}
                </tbody>
            </table>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            let activeFilter = 'all';
            const searchInput = document.getElementById('searchInput');
            const rows = Array.from(document.querySelectorAll('.route-row'));
            const countLabel = document.getElementById('routeCountBadge');
            const totalCount = rows.length;

            function applyFilters() {
                const query = searchInput.value.toLowerCase().trim();
                let visibleCount = 0;

                rows.forEach(row => {
                    let matchesFilter = true;
                    if (activeFilter !== 'all') {
                        const attrName = 'data-' + activeFilter.replace(/_/g, '-');
                        matchesFilter = row.getAttribute(attrName) === 'true';
                    }

                    let matchesSearch = true;
                    if (query) {
                        matchesSearch = row.textContent.toLowerCase().includes(query);
                    }

                    if (matchesFilter && matchesSearch) {
                        row.style.display = '';
                        visibleCount++;
                    } else {
                        row.style.display = 'none';
                    }
                });

                countLabel.textContent = `Showing ${visibleCount} of ${totalCount}`;
            }

            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    activeFilter = this.getAttribute('data-filter');
                    applyFilters();
                });
            });

            searchInput.addEventListener('input', applyFilters);
        });
    </script>
</body>
</html>
"""

def normalise_domain(domain: str) -> str:
    """Ensures domain has a protocol and no trailing slash."""
    clean = domain.strip().rstrip('/')
    if not (clean.startswith('http://') or clean.startswith('https://')):
        clean = 'https://' + clean
    return clean

def build_fqdn(domain: str, route: str) -> str:
    """Builds a full qualified URL from a domain and route."""
    clean_domain = normalise_domain(domain)
    clean_route = route.strip()
    if clean_route == '/' or not clean_route:
        return f"{clean_domain}/"
    if clean_route.startswith('/'):
        return f"{clean_domain}{clean_route}"
    return f"{clean_domain}/{clean_route}"

def extract_route_items(data, json_path: str):
    """
    Normalises input JSON data to a list of route objects.
    Automatically handles files wrapped in an object/dict (e.g. {'routeList': [...]}, {'routes': [...]}).
    """
    if isinstance(data, list):
        return data

    if isinstance(data, dict):
        # 1. Check for common route list keys
        for key in ['routeList', 'routes', 'data', 'items']:
            if key in data and isinstance(data[key], list):
                return data[key]
        
        # 2. Check for any list in dict values that contains route objects
        for val in data.values():
            if isinstance(val, list) and val and isinstance(val[0], dict) and 'route' in val[0]:
                return val
        
        # 3. Check if the dictionary itself is a single route object
        if 'route' in data:
            return [data]

    raise ValueError(f"Expected a list of route objects or a dictionary containing 'routeList' in {json_path}, got {type(data)}")

def parse_dato_route_json(json_path: str, domain: str):
    """Parses a Dato route list JSON and computes SEO audit flags."""
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    route_items = extract_route_items(data, json_path)

    rows = []
    for item in route_items:
        if not isinstance(item, dict):
            continue
        route = item.get('route', '')
        if not route and route != '/':
            continue

        metadata = item.get('metadata') or {}
        
        url = build_fqdn(domain, route)
        published_at = item.get('_publishedAt', '')
        published_at_formatted = published_at[:10] if published_at else ''

        seo_title = (metadata.get('seoTitle') or metadata.get('title') or metadata.get('pageTitle') or '').strip()
        seo_description = (metadata.get('seoDescription') or metadata.get('description') or metadata.get('metaDescription') or '').strip()
        canonical_url = (metadata.get('canonicalUrl') or metadata.get('canonical') or '').strip()

        rows.append({
            'url': url,
            'route': route,
            'seo_title': seo_title,
            'seo_description': seo_description,
            'canonical_url': canonical_url,
            'google_bot_follow': metadata.get('googleBotFollow', metadata.get('follow', True)),
            'google_bot_index': metadata.get('googleBotIndex', metadata.get('index', True)),
            'index': metadata.get('index', metadata.get('googleBotIndex', True)),
            'follow': metadata.get('follow', metadata.get('googleBotFollow', True)),
            'status': item.get('_status', ''),
            'published_at': published_at,
            'published_at_formatted': published_at_formatted
        })

    # Count title and description occurrences to detect duplicates
    title_counts = Counter(r['seo_title'].lower() for r in rows if r['seo_title'])
    desc_counts = Counter(r['seo_description'].lower() for r in rows if r['seo_description'])

    for r in rows:
        title = r['seo_title']
        desc = r['seo_description']
        canon = r['canonical_url']
        url = r['url']

        r['missing_title'] = not bool(title)
        r['duplicate_title'] = bool(title and title_counts[title.lower()] > 1)
        r['missing_meta_description'] = not bool(desc)
        r['duplicate_meta_description'] = bool(desc and desc_counts[desc.lower()] > 1)
        r['missing_canonical'] = not bool(canon)
        r['differing_canonical'] = bool(canon and canon.rstrip('/') != url.rstrip('/'))

    return rows

def export_dato_routes(json_path: str, domain: str, output_dir: str = None, output_prefix: str = None):
    """
    Exports a DatoCMS route list JSON into CSV, HTML, and plain TXT files.
    """
    norm_domain = normalise_domain(domain)
    routes = parse_dato_route_json(json_path, norm_domain)

    if not output_dir:
        output_dir = get_output_dir(norm_domain)
    os.makedirs(output_dir, exist_ok=True)

    if not output_prefix:
        json_basename = os.path.splitext(os.path.basename(json_path))[0]
        clean_name = json_basename.replace('_', '-')
        output_prefix = f"dato-routes-{clean_name}"

    csv_path = os.path.join(output_dir, f"{output_prefix}.csv")
    html_path = os.path.join(output_dir, f"{output_prefix}.html")
    txt_path = os.path.join(output_dir, f"{output_prefix}.txt")

    # 1. Export CSV
    df = pd.DataFrame(routes)
    df_csv = df.drop(columns=['published_at_formatted'], errors='ignore')
    df_csv.to_csv(csv_path, index=False, encoding='utf-8')

    # 2. Export TXT (URL per line)
    with open(txt_path, 'w', encoding='utf-8') as f:
        for r in routes:
            f.write(r['url'] + '\n')

    # 3. Calculate filter counts
    filter_counts = {
        'all': len(routes),
        'missing_title': sum(1 for r in routes if r['missing_title']),
        'duplicate_title': sum(1 for r in routes if r['duplicate_title']),
        'missing_meta_description': sum(1 for r in routes if r['missing_meta_description']),
        'duplicate_meta_description': sum(1 for r in routes if r['duplicate_meta_description']),
        'missing_canonical': sum(1 for r in routes if r['missing_canonical']),
        'differing_canonical': sum(1 for r in routes if r['differing_canonical']),
    }

    # 4. Export HTML (Full width simple Bootstrap table, zero chips)
    template = Environment().from_string(HTML_TEMPLATE)
    html_content = template.render(
        page_title="DatoCMS Route List",
        domain=norm_domain,
        routes=routes,
        filter_counts=filter_counts,
        source_file=os.path.basename(json_path),
        generation_date=datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    )
    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(html_content)

    print(f"Exported {len(routes)} routes:")
    print(f"CSV saved to: {csv_path}")
    print(f"HTML saved to: {html_path}")
    print(f"TXT saved to: {txt_path}")

    return {
        'csv': csv_path,
        'html': html_path,
        'txt': txt_path,
        'count': len(routes),
        'filter_counts': filter_counts
    }

def main():
    parser = argparse.ArgumentParser(description="Export DatoCMS route list JSON to CSV, HTML, and TXT.")
    parser.add_argument("json_file", help="Path to the Dato route list JSON file (e.g. config/hr-inform-route-list.json).")
    parser.add_argument("--domain", "-d", required=True, help="Domain to prepend for FQDN (e.g. https://www.hr-inform.co.uk).")
    parser.add_argument("--output-dir", "-o", default=None, help="Directory to save output files (defaults to property output directory).")
    parser.add_argument("--output-prefix", "-p", default=None, help="Prefix for output filenames.")

    args = parser.parse_args()

    if not os.path.exists(args.json_file):
        print(f"Error: JSON file '{args.json_file}' not found.")
        sys.exit(1)

    export_dato_routes(
        json_path=args.json_file,
        domain=args.domain,
        output_dir=args.output_dir,
        output_prefix=args.output_prefix
    )

if __name__ == '__main__':
    main()
