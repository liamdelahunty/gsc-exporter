import os
import json
import tempfile
import pandas as pd
from utilities.export_dato_routes import export_dato_routes, build_fqdn, normalise_domain

def test_normalise_domain_and_build_fqdn():
    assert normalise_domain("www.example.com") == "https://www.example.com"
    assert normalise_domain("https://www.example.com/") == "https://www.example.com"
    assert normalise_domain("http://example.com") == "http://example.com"

    assert build_fqdn("https://www.example.com", "/") == "https://www.example.com/"
    assert build_fqdn("https://www.example.com", "/about") == "https://www.example.com/about"
    assert build_fqdn("https://www.example.com", "contact") == "https://www.example.com/contact"

def test_export_dato_routes_execution():
    sample_data = [
        {
            "route": "/",
            "metadata": {
                "seoTitle": "Duplicate Title",
                "seoDescription": "Duplicate Description",
                "canonicalUrl": "https://www.example.com/",
                "googleBotFollow": True,
                "googleBotIndex": True,
                "index": True,
                "follow": True
            },
            "_status": "published",
            "_publishedAt": "2026-01-27T11:22:19+00:00"
        },
        {
            "route": "/about-us",
            "metadata": {
                "seoTitle": "Duplicate Title",
                "seoDescription": "Duplicate Description",
                "canonicalUrl": "",
                "googleBotFollow": False,
                "googleBotIndex": False,
                "index": False,
                "follow": False
            },
            "_status": "draft",
            "_publishedAt": None
        },
        {
            "route": "/contact",
            "metadata": {
                "seoTitle": "",
                "seoDescription": "",
                "canonicalUrl": "https://www.example.com/other",
                "googleBotFollow": True,
                "googleBotIndex": True,
                "index": True,
                "follow": True
            },
            "_status": "published",
            "_publishedAt": "2026-02-01T10:00:00+00:00"
        }
    ]

    with tempfile.TemporaryDirectory() as tmpdir:
        json_file = os.path.join(tmpdir, "test-routes.json")
        with open(json_file, 'w', encoding='utf-8') as f:
            json.dump(sample_data, f)

        out_dir = os.path.join(tmpdir, "out")
        res = export_dato_routes(json_file, "https://www.example.com", output_dir=out_dir, output_prefix="test-routes")

        assert res['count'] == 3
        assert os.path.exists(res['csv'])
        assert os.path.exists(res['html'])
        assert os.path.exists(res['txt'])

        # Check filter counts
        counts = res['filter_counts']
        assert counts['all'] == 3
        assert counts['missing_title'] == 1 # /contact
        assert counts['duplicate_title'] == 2 # / and /about-us
        assert counts['missing_meta_description'] == 1 # /contact
        assert counts['duplicate_meta_description'] == 2 # / and /about-us
        assert counts['missing_canonical'] == 1 # /about-us
        assert counts['differing_canonical'] == 1 # /contact pointing to /other

        # Check CSV
        df = pd.read_csv(res['csv'])
        assert len(df) == 3
        assert df.iloc[0]['url'] == "https://www.example.com/"
        assert df.iloc[1]['url'] == "https://www.example.com/about-us"
        assert df.iloc[0]['duplicate_title'] == True
        assert df.iloc[2]['missing_title'] == True
        assert df.iloc[1]['missing_canonical'] == True
        assert df.iloc[2]['differing_canonical'] == True

        # Check TXT
        with open(res['txt'], 'r', encoding='utf-8') as f:
            lines = [line.strip() for line in f if line.strip()]
        assert lines == [
            "https://www.example.com/",
            "https://www.example.com/about-us",
            "https://www.example.com/contact"
        ]

        # Check HTML
        with open(res['html'], 'r', encoding='utf-8') as f:
            html = f.read()

        # Full-width container
        assert "container-fluid" in html
        # Zero badge/chip classes in table
        assert "badge bg-" not in html
        assert "<span class=\"badge" not in html
        # Plain text index/noindex
        assert "<td>index</td>" in html
        assert "<td>noindex</td>" in html
        # Filter buttons present
        assert 'data-filter="missing_title"' in html
        assert 'data-filter="duplicate_title"' in html
        assert 'data-filter="missing_meta_description"' in html
        assert 'data-filter="duplicate_meta_description"' in html
        assert 'data-filter="missing_canonical"' in html
        assert 'data-filter="differing_canonical"' in html


def test_export_dato_routes_dict_wrapper():
    sample_dict_data = {
        "routeList": [
            {
                "route": "/",
                "metadata": {
                    "title": "Wrapped Title",
                    "description": "Wrapped Description",
                    "canonicalUrl": "https://www.example.co.uk",
                    "index": True,
                    "follow": True
                },
                "_status": "published",
                "_publishedAt": "2026-06-12T09:51:33+01:00"
            }
        ],
        "episodeRouteList": [
            {"title": "Podcast Episode 1", "episodeId": "123"}
        ]
    }

    with tempfile.TemporaryDirectory() as tmpdir:
        json_file = os.path.join(tmpdir, "croneri-routes.json")
        with open(json_file, 'w', encoding='utf-8') as f:
            json.dump(sample_dict_data, f)

        out_dir = os.path.join(tmpdir, "out")
        res = export_dato_routes(json_file, "https://www.example.co.uk", output_dir=out_dir)

        assert res['count'] == 1
        df = pd.read_csv(res['csv'])
        assert len(df) == 1
        assert df.iloc[0]['url'] == "https://www.example.co.uk/"
        assert df.iloc[0]['seo_title'] == "Wrapped Title"
        assert df.iloc[0]['seo_description'] == "Wrapped Description"

