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
                "seoTitle": "Homepage Title",
                "seoDescription": "Homepage Description",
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
                "seoTitle": "About Us",
                "seoDescription": "",
                "canonicalUrl": "",
                "googleBotFollow": False,
                "googleBotIndex": False,
                "index": False,
                "follow": False
            },
            "_status": "draft",
            "_publishedAt": None
        }
    ]

    with tempfile.TemporaryDirectory() as tmpdir:
        json_file = os.path.join(tmpdir, "test-routes.json")
        with open(json_file, 'w', encoding='utf-8') as f:
            json.dump(sample_data, f)

        out_dir = os.path.join(tmpdir, "out")
        res = export_dato_routes(json_file, "https://www.example.com", output_dir=out_dir, output_prefix="test-routes")

        assert res['count'] == 2
        assert os.path.exists(res['csv'])
        assert os.path.exists(res['html'])
        assert os.path.exists(res['txt'])

        # Check CSV
        df = pd.read_csv(res['csv'])
        assert len(df) == 2
        assert df.iloc[0]['url'] == "https://www.example.com/"
        assert df.iloc[1]['url'] == "https://www.example.com/about-us"
        assert df.iloc[0]['seo_title'] == "Homepage Title"

        # Check TXT
        with open(res['txt'], 'r', encoding='utf-8') as f:
            lines = [line.strip() for line in f if line.strip()]
        assert lines == ["https://www.example.com/", "https://www.example.com/about-us"]

        # Check HTML
        with open(res['html'], 'r', encoding='utf-8') as f:
            html = f.read()
        assert "container-fluid" in html
        assert "Homepage Title" in html
        assert "https://www.example.com/about-us" in html
        assert "badge bg-warning text-dark" in html # for noindex
