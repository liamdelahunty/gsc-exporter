/**
 * Synthetic example report definitions for core and monitoring reports (34 reports, 42 HTML variations).
 */
window.EXAMPLE_REPORTS_CORE = {
    // 1. Key Performance Metrics (Monthly + Weekly)
    "key-performance-metrics-monthly": {
        script: "reports/key_performance_metrics.py",
        title: "Google Organic Performance Report for sc-domain:example.com",
        subtitle: "Monthly breakdown from 2026-06 to 2026-11 (16-month lookback example, latest 6 months shown)",
        kpis: [
            { label: "Latest Month Clicks", value: "48,920" },
            { label: "Latest Month Impressions", value: "1,425,600" },
            { label: "Average CTR", value: "3.43%" },
            { label: "Average Position", value: "12.40" }
        ],
        charts: [{
            title: "Monthly Clicks vs Impressions",
            type: "line",
            dualAxis: true,
            yLabel: "Clicks",
            y1Label: "Impressions",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "Clicks", data: [41200, 42850, 39600, 44900, 46310, 48920], borderColor: "#0d6efd", backgroundColor: "rgba(13,110,253,0.12)", yAxisID: "y", tension: 0.2 },
                { label: "Impressions", data: [1210000, 1265000, 1190000, 1340000, 1388000, 1425600], borderColor: "#dc3545", backgroundColor: "rgba(220,53,69,0.1)", yAxisID: "y1", tension: 0.2 }
            ]
        }],
        tables: [{
            title: "Monthly Data",
            columns: ["month", "clicks", "impressions", "ctr", "position"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["2026-11", "48,920", "1,425,600", "3.43%", "12.40"],
                ["2026-10", "46,310", "1,388,000", "3.34%", "12.75"],
                ["2026-09", "44,900", "1,340,000", "3.35%", "13.02"],
                ["2026-08", "39,600", "1,190,000", "3.33%", "13.45"],
                ["2026-07", "42,850", "1,265,000", "3.39%", "13.10"],
                ["2026-06", "41,200", "1,210,000", "3.40%", "13.28"]
            ]
        }]
    },
    "key-performance-metrics-weekly": {
        script: "reports/key_performance_metrics.py --weekly --weeks 4",
        title: "Google Organic Performance Report for sc-domain:example.com",
        subtitle: "Weekly breakdown (4 weeks, Monday-anchored) from 2026-11-02 to 2026-11-29",
        charts: [{
            title: "Weekly Clicks vs Impressions",
            type: "line",
            dualAxis: true,
            yLabel: "Clicks",
            y1Label: "Impressions",
            labels: ["2026-11-02", "2026-11-09", "2026-11-16", "2026-11-23"],
            datasets: [
                { label: "Clicks", data: [11420, 12180, 12650, 12910], borderColor: "#0d6efd", yAxisID: "y", tension: 0.2 },
                { label: "Impressions", data: [338400, 351200, 362900, 374100], borderColor: "#dc3545", yAxisID: "y1", tension: 0.2 }
            ]
        }],
        tables: [{
            title: "Weekly Data",
            columns: ["Week Commencing", "clicks", "impressions", "ctr", "position"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["2026-11-23", "12,910", "374,100", "3.45%", "12.15"],
                ["2026-11-16", "12,650", "362,900", "3.49%", "12.31"],
                ["2026-11-09", "12,180", "351,200", "3.47%", "12.48"],
                ["2026-11-02", "11,420", "338,400", "3.37%", "12.66"]
            ]
        }]
    },

    // 2. Monthly Summary Report (Single + Account-Wide)
    "monthly-summary-single-site": {
        script: "reports/monthly_summary_report.py",
        title: "GSC Monthly Summary for sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Property Summary",
            columns: ["Property", "Total Clicks", "Impressions", "CTR", "Avg. Position", "# Queries", "# Pages"],
            rightAlign: [1, 2, 3, 4, 5, 6],
            rows: [
                ["sc-domain:example.com", "48,920", "1,425,600", "3.43%", "12.40", "18,450", "2,310"]
            ]
        }],
        notes: {
            title: "About These Figures: Data Accuracy and Methodology",
            intro: "Headline totals, # Queries, and # Pages are fetched via separate Google Search Console API requests to maximise accuracy:",
            items: [
                { label: "Total Clicks, Impressions, CTR, and Avg. Position", text: "Unfiltered property-level Google Web Search totals (no dimensions), including traffic from anonymised queries." },
                { label: "# Queries and # Pages", text: "Fetched via separate single-dimension requests (['query'] and ['page']). Fetching ['page'] independently avoids query privacy filtering, so # Pages is often higher and more complete than in ['query', 'page'] reports." },
                { label: "Limitations", text: "# Queries counts visible (non-anonymised) queries only; figures cover Web Search only; very large properties may hit Google's per-request API row cap (~50,000 rows); warm the cache with cache_warmer.py to avoid reusing capped cache files." }
            ]
        }
    },
    "monthly-summary-account-wide": {
        script: "reports/monthly_summary_report.py --account-wide",
        title: "GSC Monthly Summary (Account-Wide)",
        subtitle: "Period: 2026-11-01 to 2026-11-30 across all accessible GSC properties",
        tables: [{
            title: "Account-Wide Performance Breakdown",
            columns: ["Property", "Total Clicks", "Impressions", "CTR", "Avg. Position", "# Queries", "# Pages"],
            rightAlign: [1, 2, 3, 4, 5, 6],
            rows: [
                ["sc-domain:example-news.co.uk", "72,410", "2,180,000", "3.32%", "10.85", "29,140", "4,820"],
                ["https://www.example.com/", "48,920", "1,425,600", "3.43%", "12.40", "18,450", "2,310"],
                ["https://library.example.com/", "34,120", "1,295,000", "2.63%", "14.22", "15,290", "3,940"],
                ["sc-domain:advice-example.org", "19,640", "688,800", "2.85%", "13.70", "8,710", "1,180"],
                ["https://app.example.com/", "9,260", "331,000", "2.80%", "9.45", "3,120", "415"]
            ]
        }],
        notes: {
            title: "About These Figures: Data Accuracy and Methodology",
            intro: "Headline totals, # Queries, and # Pages are fetched via separate Google Search Console API requests to maximise accuracy:",
            items: [
                { label: "Total Clicks, Impressions, CTR, and Avg. Position", text: "Unfiltered property-level Google Web Search totals (no dimensions), including traffic from anonymised queries." },
                { label: "# Queries and # Pages", text: "Fetched via separate single-dimension requests (['query'] and ['page']). Fetching ['page'] independently avoids query privacy filtering, so # Pages is often higher and more complete than in ['query', 'page'] reports." },
                { label: "Limitations", text: "# Queries counts visible (non-anonymised) queries only; figures cover Web Search only; very large properties may hit Google's per-request API row cap (~50,000 rows); warm the cache with cache_warmer.py to avoid reusing capped cache files." }
            ]
        }
    },

    // 3. Historical Summary Report
    "historical-summary-report": {
        script: "reports/historical_summary_report.py",
        title: "Historical Performance Trend for sc-domain:example.com",
        subtitle: "Consolidated from monthly-summary-report CSV archives (2026-06 to 2026-11)",
        charts: [
            {
                title: "Clicks and Impressions Over Time",
                type: "line",
                dualAxis: true,
                yLabel: "Clicks",
                y1Label: "Impressions",
                labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
                datasets: [
                    { label: "Clicks", data: [41200, 42850, 39600, 44900, 46310, 48920], borderColor: "#0d6efd", yAxisID: "y" },
                    { label: "Impressions", data: [1210000, 1265000, 1190000, 1340000, 1388000, 1425600], borderColor: "#198754", yAxisID: "y1" }
                ]
            },
            {
                title: "Unique Queries and Active Pages",
                type: "line",
                dualAxis: true,
                yLabel: "# Queries",
                y1Label: "# Pages",
                labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
                datasets: [
                    { label: "# Queries", data: [15200, 15840, 15110, 16900, 17620, 18450], borderColor: "#6f42c1", yAxisID: "y" },
                    { label: "# Pages", data: [2040, 2095, 2080, 2170, 2245, 2310], borderColor: "#fd7e14", yAxisID: "y1" }
                ]
            }
        ],
        tables: [{
            title: "Historical Archive Table",
            columns: ["Month", "Clicks", "Impressions", "CTR", "Avg. Position", "# Queries", "# Pages"],
            rightAlign: [1, 2, 3, 4, 5, 6],
            rows: [
                ["2026-11", "48,920", "1,425,600", "3.43%", "12.40", "18,450", "2,310"],
                ["2026-10", "46,310", "1,388,000", "3.34%", "12.75", "17,620", "2,245"],
                ["2026-09", "44,900", "1,340,000", "3.35%", "13.02", "16,900", "2,170"],
                ["2026-08", "39,600", "1,190,000", "3.33%", "13.45", "15,110", "2,080"]
            ]
        }]
    },

    // 4. Snapshot Report
    "snapshot-report": {
        script: "reports/snapshot_report.py",
        title: "Performance Snapshot for sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        kpis: [
            { label: "Total Clicks", value: "48,920" },
            { label: "Total Impressions", value: "1,425,600" },
            { label: "Average CTR", value: "3.43%" },
            { label: "Average Position", value: "12.40" }
        ],
        tables: [
            {
                title: "Top Pages by Clicks",
                columns: ["Page", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [1, 2, 3, 4],
                rows: [
                    ["https://example.com/guides/statutory-sick-pay/", "5,420", "82,100", "6.60%", "2.1"],
                    ["https://example.com/templates/payslip-template/", "4,190", "71,400", "5.87%", "2.8"],
                    ["https://example.com/guides/annual-leave-calculator/", "3,810", "68,900", "5.53%", "3.2"]
                ]
            },
            {
                title: "High Impressions, Low CTR Opportunities (>= 1,000 impressions, < 1% CTR)",
                columns: ["Page", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [1, 2, 3, 4],
                rows: [
                    ["https://example.com/guides/employment-contracts/", "195", "28,400", "0.69%", "9.4"],
                    ["https://example.com/guides/redundancy-consultation/", "142", "19,800", "0.72%", "11.2"]
                ]
            },
            {
                title: "Performance by Device",
                columns: ["Device", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [1, 2, 3, 4],
                rows: [
                    ["DESKTOP", "31,210", "864,200", "3.61%", "11.8"],
                    ["MOBILE", "16,840", "531,100", "3.17%", "13.2"],
                    ["TABLET", "870", "30,300", "2.87%", "12.9"]
                ]
            },
            {
                title: "Top Countries",
                columns: ["Country", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [1, 2, 3, 4],
                rows: [
                    ["GBR", "43,890", "1,215,000", "3.61%", "11.4"],
                    ["IRL", "1,940", "64,200", "3.02%", "13.1"],
                    ["USA", "1,410", "88,900", "1.59%", "17.8"]
                ]
            }
        ]
    },

    // 5. Consolidated Performance Overview (Sections + By Property)
    "consolidated-performance-overview-sections": {
        script: "reports/consolidated_performance_overview_report.py",
        title: "Consolidated Performance Overview (Grouped by Section)",
        subtitle: "Account-wide Search Types and Search Appearances: 2026-11-01 to 2026-11-30",
        tables: [
            {
                title: "Section 1: Performance by Search Type (All Properties)",
                columns: ["Property", "Search Type", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [2, 3, 4, 5],
                rows: [
                    ["sc-domain:example-news.co.uk", "web", "44,200", "1,620,000", "2.73%", "11.4"],
                    ["sc-domain:example-news.co.uk", "discover", "21,850", "395,000", "5.53%", "0.0"],
                    ["sc-domain:example-news.co.uk", "news", "6,360", "165,000", "3.85%", "4.2"],
                    ["https://www.example.com/", "web", "46,810", "1,380,000", "3.39%", "12.4"],
                    ["https://www.example.com/", "image", "2,110", "45,600", "4.63%", "8.7"]
                ]
            },
            {
                title: "Section 2: Performance by Search Appearance (Rich Results)",
                columns: ["Property", "Search Appearance", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [2, 3, 4, 5],
                rows: [
                    ["sc-domain:example-news.co.uk", "AMP_TOP_STORIES", "4,120", "88,400", "4.66%", "2.3"],
                    ["https://www.example.com/", "VIDEO", "1,180", "24,500", "4.82%", "4.9"],
                    ["https://www.example.com/", "TRANSLATED_RESULT", "340", "12,100", "2.81%", "9.6"]
                ]
            }
        ]
    },
    "consolidated-performance-overview-by-property": {
        script: "reports/consolidated_performance_overview_report.py",
        title: "Consolidated Performance Overview (Grouped by Property)",
        subtitle: "Per-property side-by-side Search Type and Search Appearance breakdown: 2026-11-01 to 2026-11-30",
        tables: [
            {
                title: "Property: sc-domain:example-news.co.uk",
                columns: ["Dimension", "Category", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [2, 3, 4, 5],
                rows: [
                    ["Search Type", "web", "44,200", "1,620,000", "2.73%", "11.4"],
                    ["Search Type", "discover", "21,850", "395,000", "5.53%", "0.0"],
                    ["Search Type", "news", "6,360", "165,000", "3.85%", "4.2"],
                    ["Search Appearance", "AMP_TOP_STORIES", "4,120", "88,400", "4.66%", "2.3"]
                ]
            },
            {
                title: "Property: https://www.example.com/",
                columns: ["Dimension", "Category", "Clicks", "Impressions", "CTR", "Position"],
                rightAlign: [2, 3, 4, 5],
                rows: [
                    ["Search Type", "web", "46,810", "1,380,000", "3.39%", "12.4"],
                    ["Search Type", "image", "2,110", "45,600", "4.63%", "8.7"],
                    ["Search Appearance", "VIDEO", "1,180", "24,500", "4.82%", "4.9"]
                ]
            }
        ]
    },

    // 6. GSC Wrapped
    "generate-gsc-wrapped": {
        script: "reports/generate_gsc_wrapped.py",
        title: "Google Organic Wrapped: sc-domain:example.com",
        subtitle: "Annual Review: 2025-12-01 to 2026-11-30",
        kpis: [
            { label: "Total Annual Clicks", value: "542,810" },
            { label: "Total Annual Impressions", value: "16,120,400" },
            { label: "Peak Month", value: "November 2026" },
            { label: "Non-Brand Click Share", value: "78.4%" }
        ],
        tables: [
            {
                title: "Top Pages of the Year",
                columns: ["Rank", "Page", "Clicks", "Impressions", "CTR"],
                rightAlign: [0, 2, 3, 4],
                rows: [
                    ["1", "https://example.com/guides/statutory-sick-pay/", "61,420", "940,100", "6.53%"],
                    ["2", "https://example.com/templates/payslip-template/", "48,910", "812,400", "6.02%"],
                    ["3", "https://example.com/guides/annual-leave-calculator/", "43,250", "775,800", "5.57%"]
                ]
            },
            {
                title: "Top Queries of the Year",
                columns: ["Rank", "Query", "Brand Type", "Clicks", "Impressions"],
                rightAlign: [0, 3, 4],
                rows: [
                    ["1", "example brand login", "Brand", "38,400", "94,200"],
                    ["2", "statutory sick pay rates uk", "Non-Brand", "24,180", "312,000"],
                    ["3", "free payslip template", "Non-Brand", "19,650", "288,400"]
                ]
            }
        ]
    },

    // 7. Canary Report
    "canary-report": {
        script: "reports/monitoring/canary_report.py",
        title: "GSC Proactive Monitoring (Canary Report)",
        subtitle: "Current Week: Mon 2026-11-23 to Sun 2026-11-29 | Thresholds: Green (>+10% / >+25%), Amber (<-10%), Red (<-25%)",
        tables: [{
            title: "Portfolio Clicks Health Check",
            columns: ["Property", "Current (7d)", "vs Last Week", "vs Last Month", "vs Last Year"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["sc-domain:example-news.co.uk", "18,420", { text: "+28.4%", cls: "cell-pos-strong" }, { text: "+14.2%", cls: "cell-pos-mod" }, { text: "+19.1%", cls: "cell-pos-mod" }],
                ["https://www.example.com/", "12,910", { text: "+2.1%", cls: "" }, { text: "+6.4%", cls: "" }, { text: "+11.8%", cls: "cell-pos-mod" }],
                ["https://library.example.com/", "7,840", { text: "-13.5%", cls: "cell-amber" }, { text: "-8.2%", cls: "" }, { text: "-4.1%", cls: "" }],
                ["sc-domain:advice-example.org", "3,120", { text: "-29.8%", cls: "cell-red" }, { text: "-26.1%", cls: "cell-red" }, { text: "-18.4%", cls: "cell-amber" }]
            ]
        }]
    },

    // 8. Weekly Search Type Performance
    "weekly-search-type-performance-report": {
        script: "reports/weekly_search_type_performance_report.py",
        title: "Weekly Search Type Performance for sc-domain:example.com",
        subtitle: "Analysis for the period: 2026-10-19 to 2026-11-29 (6 weeks shown of default 12 weeks)",
        charts: [
            {
                title: "Total Clicks vs Total Impressions (Weekly)",
                type: "line",
                dualAxis: true,
                yLabel: "Clicks",
                y1Label: "Impressions",
                labels: ["2026-10-19", "2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16", "2026-11-23"],
                datasets: [
                    { label: "Total Clicks", data: [14200, 15100, 14850, 17900, 16400, 18420], borderColor: "#0d6efd", yAxisID: "y" },
                    { label: "Total Impressions", data: [420000, 445000, 438000, 512000, 485000, 540000], borderColor: "#dc3545", yAxisID: "y1" }
                ]
            },
            {
                title: "Clicks by Search Type Over Time (Stacked)",
                type: "bar",
                stacked: true,
                yLabel: "Clicks",
                labels: ["2026-10-19", "2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16", "2026-11-23"],
                datasets: [
                    { label: "web", data: [10400, 10800, 10650, 11200, 11100, 11600], backgroundColor: "#36a2eb" },
                    { label: "discover", data: [2400, 2900, 2750, 5100, 3800, 5120], backgroundColor: "#ff9f40" },
                    { label: "news", data: [1100, 1050, 1120, 1240, 1180, 1340], backgroundColor: "#9966ff" },
                    { label: "image", data: [300, 350, 330, 360, 320, 360], backgroundColor: "#ff6384" }
                ]
            }
        ],
        tables: [{
            title: "Weekly Data Table",
            columns: ["Week Commencing", "Total Clicks", "Total Impressions", "CTR", "Web Clicks", "Discover Clicks", "News Clicks", "Image Clicks"],
            rightAlign: [1, 2, 3, 4, 5, 6, 7],
            rows: [
                ["2026-11-23", "18,420", "540,000", "3.41%", "11,600", "5,120", "1,340", "360"],
                ["2026-11-16", "16,400", "485,000", "3.38%", "11,100", "3,800", "1,180", "320"],
                ["2026-11-09", "17,900", "512,000", "3.50%", "11,200", "5,100", "1,240", "360"],
                ["2026-11-02", "14,850", "438,000", "3.39%", "10,650", "2,750", "1,120", "330"]
            ]
        }]
    },

    // 9. Monthly Search Type Performance
    "monthly-search-type-performance-report": {
        script: "reports/monthly_search_type_performance_report.py",
        title: "Monthly Search Type Performance for sc-domain:example.com",
        subtitle: "Period: 2026-06 to 2026-11 (6-month sample of 16-month report)",
        charts: [{
            title: "Monthly Clicks by Search Type (Stacked)",
            type: "bar",
            stacked: true,
            yLabel: "Clicks",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "web", data: [41200, 42850, 39600, 44900, 46310, 48920], backgroundColor: "#36a2eb" },
                { label: "discover", data: [9800, 12400, 8100, 15200, 13900, 18600], backgroundColor: "#ff9f40" },
                { label: "news", data: [4200, 4500, 3900, 4800, 4950, 5400], backgroundColor: "#9966ff" },
                { label: "image", data: [1200, 1350, 1180, 1410, 1480, 1520], backgroundColor: "#ff6384" }
            ]
        }],
        tables: [{
            title: "Monthly Breakdown by Search Type",
            columns: ["Month", "Total Clicks", "Web", "Discover", "News", "Image", "Video", "Google News"],
            rightAlign: [1, 2, 3, 4, 5, 6, 7],
            rows: [
                ["2026-11", "74,890", "48,920", "18,600", "5,400", "1,520", "110", "340"],
                ["2026-10", "67,010", "46,310", "13,900", "4,950", "1,480", "95", "275"],
                ["2026-09", "66,680", "44,900", "15,200", "4,800", "1,410", "90", "280"]
            ]
        }]
    },

    // 10. Search Type Performance
    "search-type-performance": {
        script: "reports/search_type_performance.py",
        title: "Search Type Performance: sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Daily Clicks and Impressions by Search Type (Sample Days)",
            columns: ["Date", "web_clicks", "discover_clicks", "news_clicks", "image_clicks", "video_clicks", "googleNews_clicks"],
            rightAlign: [1, 2, 3, 4, 5, 6],
            rows: [
                ["2026-11-30", "1,940", "720", "215", "54", "4", "18"],
                ["2026-11-29", "1,120", "610", "140", "42", "2", "11"],
                ["2026-11-28", "1,080", "540", "135", "39", "3", "9"],
                ["2026-11-27", "1,890", "890", "240", "58", "5", "22"]
            ]
        }]
    },

    // 11. Consolidated Traffic Report
    "consolidated-traffic-report": {
        script: "reports/consolidated_traffic_report.py",
        title: "Consolidated Traffic Report (Web, Discover & News): sc-domain:example.com",
        subtitle: "Multi-month publisher reach: 2026-06 to 2026-11",
        charts: [{
            title: "Combined Organic Reach (Web + Discover + News)",
            type: "line",
            yLabel: "Clicks",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "Total Clicks", data: [55200, 59750, 51600, 64900, 65160, 72920], borderColor: "#212529", tension: 0.2 },
                { label: "Web Clicks", data: [41200, 42850, 39600, 44900, 46310, 48920], borderColor: "#0d6efd", tension: 0.2 },
                { label: "Discover Clicks", data: [9800, 12400, 8100, 15200, 13900, 18600], borderColor: "#fd7e14", tension: 0.2 }
            ]
        }],
        tables: [{
            title: "Monthly Consolidated Traffic",
            columns: ["Month", "Total Clicks", "Web Clicks", "Discover Clicks", "News Clicks", "Total Impressions"],
            rightAlign: [1, 2, 3, 4, 5],
            rows: [
                ["2026-11", "72,920", "48,920", "18,600", "5,400", "1,910,200"],
                ["2026-10", "65,160", "46,310", "13,900", "4,950", "1,785,400"],
                ["2026-09", "64,900", "44,900", "15,200", "4,800", "1,760,100"]
            ]
        }]
    },

    // 12. Discover Key Performance Metrics
    "discover-key-performance-metrics": {
        script: "reports/discover_key_performance_metrics.py",
        title: "Google Discover Performance Report for sc-domain:example.com",
        subtitle: "Monthly breakdown from 2026-06 to 2026-11",
        charts: [{
            title: "Discover Monthly Clicks vs Impressions",
            type: "line",
            dualAxis: true,
            yLabel: "Clicks",
            y1Label: "Impressions",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "Discover Clicks", data: [9800, 12400, 8100, 15200, 13900, 18600], borderColor: "#fd7e14", yAxisID: "y" },
                { label: "Discover Impressions", data: [145000, 178000, 128000, 215000, 198000, 264000], borderColor: "#6c757d", yAxisID: "y1" }
            ]
        }],
        tables: [{
            title: "Discover Monthly Data",
            columns: ["month", "clicks", "impressions", "ctr"],
            rightAlign: [1, 2, 3],
            rows: [
                ["2026-11", "18,600", "264,000", "7.05%"],
                ["2026-10", "13,900", "198,000", "7.02%"],
                ["2026-09", "15,200", "215,000", "7.07%"],
                ["2026-08", "8,100", "128,000", "6.33%"]
            ]
        }]
    },

    // 13. Daily Performance Matrix (Discover + Web)
    "daily-performance-matrix-discover": {
        script: "reports/daily_performance_matrix.py --search-type discover",
        title: "Daily Performance Matrix (Google Discover): sc-domain:example.com",
        subtitle: "Period: 2026-11-23 to 2026-11-29 (7-day sample of calendar clicks matrix)",
        tables: [{
            title: "Page-Level Daily Clicks Matrix (Discover)",
            columns: ["Page", "Popular Days", "Total Clicks", "Nov 23", "Nov 24", "Nov 25", "Nov 26", "Nov 27", "Nov 28", "Nov 29"],
            rightAlign: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            rows: [
                ["/news/autumn-budget-tax-changes/", "4", "3,420", { text: "1,480", cls: "cell-heat-high" }, { text: "1,120", cls: "cell-heat-high" }, { text: "540", cls: "cell-heat-med" }, "190", "60", "20", "10"],
                ["/news/hmrc-self-assessment-deadline/", "3", "1,890", "40", "90", { text: "820", cls: "cell-heat-high" }, { text: "610", cls: "cell-heat-med" }, "240", "65", "25"],
                ["/news/national-insurance-update/", "2", "1,140", "0", "0", "0", "120", { text: "640", cls: "cell-heat-high" }, { text: "290", cls: "cell-heat-med" }, "90"]
            ]
        }]
    },
    "daily-performance-matrix-web": {
        script: "reports/daily_performance_matrix.py --search-type web",
        title: "Daily Performance Matrix (Web Search): sc-domain:example.com",
        subtitle: "Period: 2026-11-23 to 2026-11-29 (7-day sample of evergreen daily Web matrix)",
        tables: [{
            title: "Page-Level Daily Clicks Matrix (Web)",
            columns: ["Page", "Popular Days", "Total Clicks", "Nov 23", "Nov 24", "Nov 25", "Nov 26", "Nov 27", "Nov 28", "Nov 29"],
            rightAlign: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            rows: [
                ["/guides/statutory-sick-pay/", "7", "1,310", { text: "245", cls: "cell-heat-high" }, { text: "238", cls: "cell-heat-high" }, { text: "229", cls: "cell-heat-high" }, { text: "218", cls: "cell-heat-med" }, { text: "194", cls: "cell-heat-med" }, "96", "90"],
                ["/templates/payslip-template/", "7", "1,040", { text: "195", cls: "cell-heat-med" }, { text: "188", cls: "cell-heat-med" }, { text: "192", cls: "cell-heat-med" }, { text: "181", cls: "cell-heat-med" }, "164", "62", "58"]
            ]
        }]
    },

    // 14. Weekly Editorial Summary (Internal + Distribution)
    "weekly-editorial-summary-internal": {
        script: "reports/weekly_editorial_summary_report.py (Internal Edition)",
        title: "Weekly Editorial Summary (Internal): sc-domain:example.com",
        subtitle: "2026-11-23 to 2026-11-29 vs 2026-11-16 to 2026-11-22 | Includes copy-paste email summary and full diagnostic notes",
        preBlock: {
            title: "Copy-Paste Email Summary",
            content: "Weekly Organic Performance (23 Nov - 29 Nov vs prior 7 days):\n- Web Search: 11,600 clicks (+4.5%) | Top Story: /news/autumn-budget-tax-changes/ (1,420 clicks)\n- Google Discover: 5,120 clicks (+34.7%) | Top Story: /news/autumn-budget-tax-changes/ (3,420 clicks)\n- Google News: 1,340 clicks (+13.6%) | Top Story: /news/hmrc-self-assessment-deadline/ (480 clicks)"
        },
        tables: [{
            title: "Channel Comparison (Week-on-Week)",
            columns: ["Channel", "Current Clicks", "Previous Clicks", "Delta", "Current Impressions", "Top Article"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["Web Search", "11,600", "11,100", { text: "+4.5%", cls: "cell-pos-mod" }, "342,000", "/news/autumn-budget-tax-changes/"],
                ["Google Discover", "5,120", "3,800", { text: "+34.7%", cls: "cell-pos-strong" }, "74,200", "/news/autumn-budget-tax-changes/"],
                ["Google News", "1,340", "1,180", { text: "+13.6%", cls: "cell-pos-mod" }, "31,800", "/news/hmrc-self-assessment-deadline/"]
            ]
        }]
    },
    "weekly-editorial-summary-distribution": {
        script: "reports/weekly_editorial_summary_report.py (Distribution Edition)",
        title: "Weekly Editorial Summary (Stakeholder Distribution): sc-domain:example.com",
        subtitle: "2026-11-23 to 2026-11-29 | Clean stakeholder-facing layout with internal tooling controls omitted",
        kpis: [
            { label: "Web Clicks", value: "11,600 (+4.5%)" },
            { label: "Discover Clicks", value: "5,120 (+34.7%)" },
            { label: "Google News Clicks", value: "1,340 (+13.6%)" }
        ],
        tables: [{
            title: "Top Performing Stories This Week (Discover & News)",
            columns: ["Rank", "Story URL", "Channel", "Clicks", "Impressions", "CTR"],
            rightAlign: [0, 3, 4, 5],
            rows: [
                ["1", "https://example.com/news/autumn-budget-tax-changes/", "Discover", "3,420", "46,100", "7.42%"],
                ["2", "https://example.com/news/hmrc-self-assessment-deadline/", "Discover", "1,890", "28,400", "6.65%"],
                ["3", "https://example.com/news/hmrc-self-assessment-deadline/", "News", "480", "9,120", "5.26%"]
            ]
        }]
    },

    // 15. Image Performance Report
    "image-performance-report": {
        script: "reports/image_performance_report.py",
        title: "Google Image Search Performance Report: sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        kpis: [
            { label: "Image Clicks", value: "2,110" },
            { label: "Image Impressions", value: "45,600" },
            { label: "Image CTR", value: "4.63%" },
            { label: "Avg Position", value: "8.70" }
        ],
        tables: [{
            title: "Query-to-Page Image Relationship Matrix",
            columns: ["Query", "Landing Page", "Clicks", "Impressions", "CTR", "Position"],
            rightAlign: [2, 3, 4, 5],
            rows: [
                ["uk payslip example layout", "/templates/payslip-template/", "412", "6,840", "6.02%", "2.4"],
                ["org chart template hr", "/templates/org-chart-guide/", "285", "5,120", "5.57%", "3.1"],
                ["risk assessment matrix", "/guides/health-safety-matrix/", "218", "4,490", "4.86%", "4.5"]
            ]
        }]
    },

    // 16. Head, Mid Tail & Long Tail
    "head-mid-long-tail-report": {
        script: "reports/head_mid_long_tail_report.py",
        title: "Head, Mid Tail & Long Tail Search Traffic Report: sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Includes GSC privacy-threshold anonymised query reconciliation",
        charts: [{
            title: "Clicks by Lexical Word-Count Tier",
            type: "bar",
            yLabel: "Clicks",
            labels: ["Head (1-2 words)", "Mid Tail (3-4 words)", "Long Tail (5+ words)", "Anonymised (Privacy)"],
            datasets: [{ label: "Clicks", data: [8420, 16940, 12810, 10750], backgroundColor: ["#0d6efd", "#198754", "#6f42c1", "#6c757d"] }]
        }],
        tables: [{
            title: "Lexical Tier & Anonymised Reconciliation Summary",
            columns: ["Segment", "Definition", "Unique Queries", "Clicks", "Share of Clicks", "CTR", "Brand Clicks %"],
            rightAlign: [2, 3, 4, 5, 6],
            rows: [
                ["Head", "1 to 2 words", "412", "8,420", "17.2%", "6.84%", "61.2%"],
                ["Mid Tail", "3 to 4 words", "4,820", "16,940", "34.6%", "4.12%", "14.5%"],
                ["Long Tail", "5+ words", "13,218", "12,810", "26.2%", "3.08%", "3.1%"],
                ["Anonymised", "GSC Privacy Threshold", "N/A", "10,750", "22.0%", "2.19%", "N/A"],
                ["Site Total", "All Search Traffic", "-", "48,920", "100.0%", "3.43%", "-"]
            ]
        }]
    },

    // 17. Query Position Analysis
    "query-position-analysis": {
        script: "reports/query_position_analysis.py",
        title: "Query Position Distribution Report for sc-domain:example.com",
        subtitle: "Period: 2026-06 to 2026-11",
        charts: [{
            title: "Clicks by Ranking Position Bucket",
            type: "bar",
            stacked: true,
            yLabel: "Clicks",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "Pos 1-3", data: [24100, 25400, 23200, 27100, 28200, 30100], backgroundColor: "#198754" },
                { label: "Pos 4-10", data: [12800, 13100, 12200, 13400, 13650, 14120], backgroundColor: "#0d6efd" },
                { label: "Pos 11-20", data: [3100, 3150, 3050, 3200, 3240, 3420], backgroundColor: "#ffc107" },
                { label: "Pos 21+", data: [1200, 1200, 1150, 1200, 1220, 1280], backgroundColor: "#adb5bd" }
            ]
        }],
        tables: [{
            title: "Monthly Query Position Breakdown",
            columns: ["Month", "Pos 1-3 Clicks", "Pos 4-10 Clicks", "Pos 11-20 Clicks", "Pos 21+ Clicks", "Total Clicks"],
            rightAlign: [1, 2, 3, 4, 5],
            rows: [
                ["2026-11", "30,100", "14,120", "3,420", "1,280", "48,920"],
                ["2026-10", "28,200", "13,650", "3,240", "1,220", "46,310"],
                ["2026-09", "27,100", "13,400", "3,200", "1,200", "44,900"]
            ]
        }]
    },

    // 18. Query Segmentation Report
    "query-segmentation-report": {
        script: "reports/query_segmentation_report.py",
        title: "Query Segmentation Report: sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Top Queries by Position Segment",
            columns: ["Query", "Position Segment", "Clicks", "Impressions", "CTR", "Avg Position"],
            rightAlign: [2, 3, 4, 5],
            rows: [
                ["statutory sick pay rates uk", "1-3", "2,410", "29,800", "8.09%", "1.8"],
                ["annual leave entitlement calculator", "4-10", "1,180", "34,200", "3.45%", "5.4"],
                ["probation review meeting template", "11-20", "310", "18,900", "1.64%", "12.6"],
                ["disciplinary hearing letter example", "11-20", "245", "16,400", "1.49%", "14.1"]
            ]
        }]
    },

    // 19. Keyword Cannibalisation Report
    "keyword-cannibalisation-report": {
        script: "reports/keyword_cannibalisation_report.py",
        title: "Keyword Cannibalisation Report: sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Queries where 2+ URLs compete for rankings",
        accordion: {
            title: "Top Cannibalised Queries (Expandable Accordion)",
            items: [
                {
                    heading: "statutory sick pay calculator",
                    summary: "3 competing URLs | 1,840 total clicks | 42,100 impressions",
                    columns: ["Competing Page", "Clicks", "Impressions", "CTR", "Position"],
                    rightAlign: [1, 2, 3, 4],
                    rows: [
                        ["https://example.com/guides/statutory-sick-pay/", "1,020", "21,400", "4.77%", "3.2"],
                        ["https://example.com/tools/ssp-calculator/", "610", "14,200", "4.30%", "4.8"],
                        ["https://example.com/blog/ssp-rates-2025/", "210", "6,500", "3.23%", "7.9"]
                    ]
                },
                {
                    heading: "probation period extension letter",
                    summary: "2 competing URLs | 940 total clicks | 26,800 impressions",
                    columns: ["Competing Page", "Clicks", "Impressions", "CTR", "Position"],
                    rightAlign: [1, 2, 3, 4],
                    rows: [
                        ["https://example.com/templates/probation-extension/", "520", "14,100", "3.69%", "4.1"],
                        ["https://example.com/guides/extending-probation/", "420", "12,700", "3.31%", "4.6"]
                    ]
                }
            ]
        }
    },

    // 20. Queries & Pages Analysis
    "queries-pages-analysis": {
        script: "reports/queries_pages_analysis.py",
        title: "Queries and Pages Analysis: sc-domain:example.com",
        subtitle: "Historical breakdown from 2026-06 to 2026-11",
        tables: [{
            title: "Performance with Unique Query and Page Footprint",
            columns: ["Period", "Clicks", "Impressions", "CTR", "Avg Position", "Unique Queries", "Unique Pages"],
            rightAlign: [1, 2, 3, 4, 5, 6],
            rows: [
                ["2026-11", "48,920", "1,425,600", "3.43%", "12.40", "18,450", "2,310"],
                ["2026-10", "46,310", "1,388,000", "3.34%", "12.75", "17,620", "2,245"],
                ["2026-09", "44,900", "1,340,000", "3.35%", "13.02", "16,900", "2,170"]
            ]
        }]
    },

    // 21. Pages & Queries Drill-Down
    "gsc-pages-queries": {
        script: "reports/gsc_pages_queries.py",
        title: "Pages and Queries Drill-Down Report: sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Brand vs Non-Brand classification active",
        kpis: [
            { label: "Total Clicks", value: "38,170" },
            { label: "Brand Clicks", value: "8,240 (21.6%)" },
            { label: "Non-Brand Clicks", value: "29,930 (78.4%)" }
        ],
        accordion: {
            title: "Top Pages with Underlying Queries",
            items: [
                {
                    heading: "https://example.com/guides/statutory-sick-pay/",
                    summary: "5,420 clicks | 312 unique queries",
                    columns: ["Query", "Brand Type", "Clicks", "Impressions", "CTR", "Position"],
                    rightAlign: [2, 3, 4, 5],
                    rows: [
                        ["statutory sick pay rates uk", "Non-Brand", "1,840", "24,200", "7.60%", "1.7"],
                        ["ssp entitlement rules", "Non-Brand", "920", "14,100", "6.52%", "2.3"],
                        ["example statutory sick pay", "Brand", "340", "1,920", "17.71%", "1.1"]
                    ]
                },
                {
                    heading: "https://example.com/templates/payslip-template/",
                    summary: "4,190 clicks | 248 unique queries",
                    columns: ["Query", "Brand Type", "Clicks", "Impressions", "CTR", "Position"],
                    rightAlign: [2, 3, 4, 5],
                    rows: [
                        ["free uk payslip template", "Non-Brand", "1,410", "21,800", "6.47%", "2.1"],
                        ["editable payslip template word", "Non-Brand", "890", "16,200", "5.49%", "2.9"]
                    ]
                }
            ]
        }
    },

    // 22. Search Appearance (Single + All Properties)
    "search-appearance-single-site": {
        script: "reports/search_appearance_report.py",
        title: "Search Appearance Report for sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Performance by Rich Result / Search Appearance",
            columns: ["Search Appearance", "Clicks", "Impressions", "CTR", "Position"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["VIDEO", "1,840", "32,400", "5.68%", "4.2"],
                ["REVIEW_SNIPPET", "1,120", "18,900", "5.93%", "3.6"],
                ["TRANSLATED_RESULT", "340", "12,100", "2.81%", "9.6"],
                ["FORUM", "215", "6,840", "3.14%", "7.8"]
            ]
        }]
    },
    "search-appearance-all-properties": {
        script: "reports/search_appearance_report.py --all-properties",
        title: "Account-wide Search Appearance Report",
        subtitle: "Period: 2026-11-01 to 2026-11-30 across all accessible properties",
        tables: [{
            title: "All Properties Search Appearance Breakdown",
            columns: ["Property", "Search Appearance", "Clicks", "Impressions", "CTR", "Position"],
            rightAlign: [2, 3, 4, 5],
            rows: [
                ["sc-domain:example-news.co.uk", "AMP_TOP_STORIES", "4,120", "88,400", "4.66%", "2.3"],
                ["https://www.example.com/", "VIDEO", "1,840", "32,400", "5.68%", "4.2"],
                ["https://www.example.com/", "REVIEW_SNIPPET", "1,120", "18,900", "5.93%", "3.6"],
                ["https://library.example.com/", "TRANSLATED_RESULT", "410", "14,200", "2.89%", "8.9"]
            ]
        }]
    },

    // 23. Page-Level Report (Web + Discover)
    "page-level-report-web": {
        script: "reports/page_level_report.py --search-type web",
        title: "Page-Level Report (Web Search): sc-domain:example.com",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        kpis: [
            { label: "Active Pages", value: "2,310" },
            { label: "Total Clicks", value: "48,920" },
            { label: "Total Impressions", value: "1,425,600" },
            { label: "Average CTR", value: "3.43%" }
        ],
        tables: [{
            title: "Top Landing Pages with Unique Query Count",
            columns: ["Page", "Clicks", "Impressions", "CTR", "Position", "Unique Queries"],
            rightAlign: [1, 2, 3, 4, 5],
            rows: [
                ["https://example.com/guides/statutory-sick-pay/", "5,420", "82,100", "6.60%", "2.1", "312"],
                ["https://example.com/templates/payslip-template/", "4,190", "71,400", "5.87%", "2.8", "248"],
                ["https://example.com/guides/annual-leave-calculator/", "3,810", "68,900", "5.53%", "3.2", "195"]
            ]
        }]
    },
    "page-level-report-discover": {
        script: "reports/page_level_report.py --search-type discover --strip-query-strings",
        title: "Page-Level Report (Google Discover, Query Strings Stripped): sc-domain:example.com",
        subtitle: "Period: 2026-11-23 to 2026-11-29 | Query-less feed (Unique Queries N/A)",
        kpis: [
            { label: "Active Discover Stories", value: "42" },
            { label: "Discover Clicks", value: "5,120" },
            { label: "Discover Impressions", value: "74,200" },
            { label: "Discover CTR", value: "6.90%" }
        ],
        tables: [{
            title: "Top Discover Pages (Parameterised URLs Consolidated)",
            columns: ["Page (Stripped)", "Clicks", "Impressions", "CTR"],
            rightAlign: [1, 2, 3],
            rows: [
                ["https://example.com/news/autumn-budget-tax-changes/", "2,140", "29,800", "7.18%"],
                ["https://example.com/news/hmrc-self-assessment-deadline/", "1,420", "21,100", "6.73%"],
                ["https://example.com/news/national-insurance-update/", "890", "13,400", "6.64%"]
            ]
        }]
    },

    // 24. Page Performance Over Time
    "page-performance-over-time": {
        script: "reports/page_performance_over_time.py",
        title: "Page Performance Over Time: sc-domain:example.com",
        subtitle: "Top pages tracked across 6 sample months ending 2026-11-30",
        charts: [{
            title: "Monthly Clicks for Top 3 Pages",
            type: "line",
            yLabel: "Clicks",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "/guides/statutory-sick-pay/", data: [4600, 4820, 4410, 5050, 5210, 5420], borderColor: "#0d6efd" },
                { label: "/templates/payslip-template/", data: [3890, 3950, 3720, 4010, 4120, 4190], borderColor: "#198754" },
                { label: "/guides/annual-leave-calculator/", data: [4950, 4620, 4100, 3980, 3890, 3810], borderColor: "#dc3545" }
            ]
        }],
        tables: [{
            title: "Monthly Clicks Matrix (Top Pages)",
            columns: ["Page", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            rightAlign: [1, 2, 3, 4, 5, 6],
            rows: [
                ["/guides/statutory-sick-pay/", "4,600", "4,820", "4,410", "5,050", "5,210", "5,420"],
                ["/templates/payslip-template/", "3,890", "3,950", "3,720", "4,010", "4,120", "4,190"],
                ["/guides/annual-leave-calculator/", "4,950", "4,620", "4,100", "3,980", "3,890", "3,810"]
            ]
        }]
    },

    // 25. Single Page Performance
    "page-performance-single-page": {
        script: "reports/page_performance_single_page.py",
        title: "Single Page Performance: https://example.com/guides/statutory-sick-pay/",
        subtitle: "Property: sc-domain:example.com | 6-month trend ending 2026-11-30",
        charts: [{
            title: "Single URL Clicks vs Impressions",
            type: "line",
            dualAxis: true,
            yLabel: "Clicks",
            y1Label: "Impressions",
            labels: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
            datasets: [
                { label: "Clicks", data: [4600, 4820, 4410, 5050, 5210, 5420], borderColor: "#0d6efd", yAxisID: "y" },
                { label: "Impressions", data: [72400, 74900, 69800, 77200, 79500, 82100], borderColor: "#6c757d", yAxisID: "y1" }
            ]
        }],
        tables: [{
            title: "Monthly Performance History for Target URL",
            columns: ["Month", "Clicks", "Impressions", "CTR", "Position"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["2026-11", "5,420", "82,100", "6.60%", "2.10"],
                ["2026-10", "5,210", "79,500", "6.55%", "2.22"],
                ["2026-09", "5,050", "77,200", "6.54%", "2.35"],
                ["2026-08", "4,410", "69,800", "6.32%", "2.58"]
            ]
        }]
    },

    // 26. Performance Analysis
    "performance-analysis": {
        script: "reports/performance_analysis.py",
        title: "Performance Analysis for sc-domain:example.com",
        subtitle: "Current: 2026-11-01 to 2026-11-30 vs Previous: 2026-10-01 to 2026-10-31",
        tables: [
            {
                title: "Rising Stars (Biggest Click Gains)",
                columns: ["Query / Page", "Current Clicks", "Previous Clicks", "Clicks Delta", "Position Delta"],
                rightAlign: [1, 2, 3, 4],
                rows: [
                    ["autumn budget employer ni rates", "1,840", "120", { text: "+1,720", cls: "cell-pos-strong" }, { text: "-6.4", cls: "cell-pos-mod" }],
                    ["statutory sick pay 2027 changes", "910", "240", { text: "+670", cls: "cell-pos-mod" }, { text: "-3.1", cls: "cell-pos-mod" }]
                ]
            },
            {
                title: "Falling Stars (Content Decay / Drops)",
                columns: ["Query / Page", "Current Clicks", "Previous Clicks", "Clicks Delta", "Position Delta"],
                rightAlign: [1, 2, 3, 4],
                rows: [
                    ["summer holiday entitlement rules", "180", "920", { text: "-740", cls: "cell-red" }, { text: "+2.8", cls: "cell-amber" }],
                    ["p11d filing deadline uk", "95", "410", { text: "-315", cls: "cell-amber" }, { text: "+4.2", cls: "cell-amber" }]
                ]
            }
        ]
    },

    // 27. Period Comparison Report
    "period-comparison-report": {
        script: "reports/period_comparison_report.py",
        title: "Period Comparison for sc-domain:example.com",
        subtitle: "Current: 2026-11-01 to 2026-11-30 vs Previous: 2026-10-01 to 2026-10-31",
        charts: [{
            title: "Period Totals Comparison (Clicks)",
            type: "bar",
            yLabel: "Clicks",
            labels: ["Previous Period (Oct 2026)", "Current Period (Nov 2026)"],
            datasets: [{ label: "Clicks", data: [46310, 48920], backgroundColor: ["#6c757d", "#0d6efd"] }]
        }],
        tables: [{
            title: "Query-Level Delta Analysis",
            columns: ["Query", "Clicks (Curr)", "Clicks (Prev)", "Clicks Delta", "Impr. Delta", "Pos. Delta"],
            rightAlign: [1, 2, 3, 4, 5],
            rows: [
                ["employer ni increase 2026", "1,620", "310", { text: "+1,310", cls: "cell-pos-strong" }, "+24,800", { text: "-4.1", cls: "cell-pos-mod" }],
                ["free payslip template", "1,410", "1,290", { text: "+120", cls: "cell-pos-mod" }, "+2,100", "-0.3"],
                ["carry over annual leave", "640", "980", { text: "-340", cls: "cell-red" }, "-6,400", { text: "+1.9", cls: "cell-amber" }]
            ]
        }]
    },

    // 28. Seasonal Performance Report
    "seasonal-performance-report": {
        script: "reports/seasonal_performance_report.py",
        title: "Seasonal Performance Report: November (sc-domain:example.com)",
        subtitle: "Same-month year-over-year page comparison across 2024, 2025, and 2026",
        tables: [{
            title: "November Performance Across 3 Years",
            columns: ["Page", "Clicks 2024", "Clicks 2025", "Clicks 2026", "YoY Clicks Diff (2026 vs 2025)"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["/guides/christmas-shut-down-leave/", "2,180", "2,640", "3,410", { text: "+770", cls: "cell-pos-strong" }],
                ["/guides/black-friday-retail-shifts/", "1,420", "1,590", "1,940", { text: "+350", cls: "cell-pos-mod" }],
                ["/guides/winter-weather-work-absence/", "980", "1,210", "940", { text: "-270", cls: "cell-amber" }]
            ]
        }]
    },

    // 29. Seasonal Page Spike Report
    "seasonal-page-spike-report": {
        script: "reports/seasonal_page_spike_report.py",
        title: "Seasonal Page Spike Report: sc-domain:example.com",
        subtitle: "Target Month: 2026-11 | Z-Score Threshold: > 2.0",
        tables: [{
            title: "Pages Experiencing Statistically Unusual Spikes",
            columns: ["Page", "Current Clicks", "Historical Mean", "Clicks Z-Score", "Impressions Z-Score"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["/guides/christmas-shut-down-leave/", "3,410", "420", { text: "+3.84", cls: "cell-pos-strong" }, "+3.61"],
                ["/news/autumn-budget-tax-changes/", "2,980", "310", { text: "+3.42", cls: "cell-pos-strong" }, "+3.19"],
                ["/guides/end-of-year-bonus-tax/", "1,240", "280", { text: "+2.45", cls: "cell-pos-mod" }, "+2.28"]
            ]
        }]
    },

    // 30. Seasonal Query Spike Report
    "seasonal-query-spike-report": {
        script: "reports/seasonal_query_spike_report.py",
        title: "Seasonal Query Spikes Report: sc-domain:example.com",
        subtitle: "Target Month: 2026-11 | Z-Score Threshold: > 2.0 | Minimum Clicks: 10",
        tables: [{
            title: "Queries Surging Above Historical Baseline",
            columns: ["Query", "Current Clicks", "Avg Monthly Clicks", "Clicks Z-Score", "Current Impressions"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["mandatory christmas shutdown annual leave", "1,120", "135", { text: "+3.76", cls: "cell-pos-strong" }, "16,800"],
                ["autumn budget employer national insurance", "980", "95", { text: "+3.51", cls: "cell-pos-strong" }, "19,400"],
                ["christmas party expenses hmrc rules", "640", "110", { text: "+2.68", cls: "cell-pos-mod" }, "11,200"]
            ]
        }]
    },

    // 31. URL Inspection Report
    "url-inspection-report": {
        script: "reports/url_inspection_report.py",
        title: "URL Inspection Report: sc-domain:example.com",
        subtitle: "Live GSC URL Inspection API Audit | Timestamp: 2026-12-03 10:15:00",
        tables: [{
            title: "Inspected URL Indexation Verdicts",
            columns: ["URL", "Verdict", "Coverage State", "Google Canonical", "Last Crawl", "Robots.txt"],
            rows: [
                ["https://example.com/guides/statutory-sick-pay/", { text: "PASS", cls: "cell-pos-mod" }, "Submitted and indexed", "Self-canonical", "2026-12-01", "ALLOWED"],
                ["https://example.com/old-guide-redirect/", { text: "NEUTRAL", cls: "cell-amber" }, "Page with redirect", "https://example.com/new-guide/", "2026-11-29", "ALLOWED"],
                ["https://example.com/draft-unindexed/", { text: "FAIL", cls: "cell-red" }, "Excluded by 'noindex' tag", "None", "2026-11-28", "ALLOWED"]
            ]
        }]
    },

    // 32. HTTP Status Checker
    "http-status-checker": {
        script: "reports/http_status_checker.py",
        title: "HTTP Status Audit: sc-domain:example.com",
        subtitle: "Live concurrent HTTP check | Timestamp: 2026-12-03 10:20:00",
        kpis: [
            { label: "URLs Checked", value: "4" },
            { label: "200 OK", value: "2" },
            { label: "3xx Redirects", value: "1" },
            { label: "4xx / 5xx Errors", value: "1" }
        ],
        tables: [{
            title: "HTTP Response and Redirect Chain Audit",
            columns: ["Requested URL", "Initial Status", "Final Status", "Redirect Hops", "Final URL", "Response (ms)"],
            rightAlign: [1, 2, 3, 5],
            rows: [
                ["https://example.com/guides/statutory-sick-pay/", "200", { text: "200", cls: "cell-pos-mod" }, "0", "https://example.com/guides/statutory-sick-pay/", "142"],
                ["https://example.com/templates/payslip-template/", "200", { text: "200", cls: "cell-pos-mod" }, "0", "https://example.com/templates/payslip-template/", "168"],
                ["https://example.com/old-ssp-page", "301", { text: "200", cls: "cell-amber" }, "1", "https://example.com/guides/statutory-sick-pay/", "284"],
                ["https://example.com/broken-legacy-link", "404", { text: "404", cls: "cell-red" }, "0", "https://example.com/broken-legacy-link", "119"]
            ]
        }]
    },

    // 33. Sitemap Generator
    "sitemap-generator": {
        script: "reports/sitemap_generator.py",
        title: "GSC Sitemap Discovery Summary: sc-domain:example.com",
        subtitle: "Lookback: 2025-08-01 to 2026-11-30 (16 months) | Accompanying XML sitemap and URL CSV saved",
        kpis: [
            { label: "Total Unique URLs Discovered", value: "3,418" },
            { label: "Minimum Impressions Filter", value: "10" },
            { label: "XML Sitemap Generated", value: "Yes (.xml)" }
        ],
        tables: [{
            title: "Monthly URL Discovery Summary",
            columns: ["Month", "URLs Seen in Month", "New Cumulative URLs"],
            rightAlign: [1, 2],
            rows: [
                ["2026-11", "2,310", "+64"],
                ["2026-10", "2,245", "+58"],
                ["2026-09", "2,170", "+71"],
                ["2026-08", "2,080", "+42"]
            ]
        }]
    },

    // 34. GSC Pages Exporter
    "gsc-pages-exporter": {
        script: "reports/gsc_pages_exporter.py",
        title: "Google Organic Pages for sc-domain-example-com",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Total unique pages found: 2,310 (3-column directory preview)",
        tables: [{
            title: "Discovered Pages Directory (Sample)",
            columns: ["Column 1", "Column 2", "Column 3"],
            rows: [
                ["https://example.com/", "https://example.com/guides/annual-leave-calculator/", "https://example.com/templates/payslip-template/"],
                ["https://example.com/about/", "https://example.com/guides/employment-contracts/", "https://example.com/templates/probation-extension/"],
                ["https://example.com/contact/", "https://example.com/guides/statutory-sick-pay/", "https://example.com/tools/ssp-calculator/"]
            ]
        }]
    }
};
