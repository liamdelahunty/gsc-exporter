/**
 * Synthetic example report definitions for migration reports (13 reports, 18 HTML variations).
 */
window.EXAMPLE_REPORTS_MIGRATIONS = {
    // 35. Top 1,000 Drupal to DatoCMS Migration Report
    "drupal-dato-top-1000-migration-report": {
        script: "reports/migrations/drupal_dato_top_1000_migration_report.py",
        title: "Top 1,000 Drupal to DatoCMS Migration Intelligence Report",
        subtitle: "Property: https://www.hr-inform.co.uk | Lookback: 2025-12-01 to 2026-11-30 (12 months)",
        kpis: [
            { label: "Migration Candidates Selected", value: "1,000" },
            { label: "Already Migrated (DatoCMS)", value: "184" },
            { label: "Cannibalised Redirects Excluded", value: "62" },
            { label: "Download Documents Separated", value: "91" }
        ],
        tables: [{
            title: "Prioritised Drupal Migration Candidates (Multi-Mechanism Scoring)",
            columns: ["Rank", "Legacy Drupal URL", "Top Query", "Clicks", "Impressions", "Comp. Score", "Tier", "Suggested Dato URL"],
            rightAlign: [0, 3, 4, 5],
            rows: [
                ["1", "/templates-and-tools/probationary-periods", "probation review template", "8,420", "142,100", "98.4", "Tier 1 (Core)", "/resources/probation-review-template"],
                ["2", "/templates-and-tools/medical-checks", "employee health questionnaire", "6,190", "118,400", "94.1", "Tier 1 (Core)", "/resources/employee-health-questionnaire-template"],
                ["3", "/employment-law/redundancy-guide", "redundancy consultation rules", "4,850", "96,200", "88.7", "Tier 2 (High Value)", "/guides/redundancy-consultation-rules"]
            ]
        }]
    },

    // 36. Download Documents Report
    "download-documents-report": {
        script: "reports/migrations/download_documents_report.py",
        title: "Download Documents Audit Report",
        subtitle: "Property: https://www.hr-inform.co.uk | Lookback: 2025-12-01 to 2026-11-30",
        kpis: [
            { label: "Unique Download Assets", value: "91" },
            { label: "Total Organic Clicks", value: "11,480" },
            { label: "Total Impressions", value: "184,200" },
            { label: "Primary File Types", value: "PDF (54), DOCX (29), XLSX (8)" }
        ],
        tables: [{
            title: "Downloadable Document Inventory",
            columns: ["Document URL", "File Type", "Primary Search Query", "Clicks", "Impressions", "CTR", "Position"],
            rightAlign: [3, 4, 5, 6],
            rows: [
                ["/system/files/downloads/Template-payslips.docx", "DOCX", "free payslip template word", "3,810", "52,400", "7.27%", "2.1"],
                ["/system/files/downloads/Holiday-entitlement-chart.pdf", "PDF", "uk holiday entitlement table pdf", "2,140", "38,900", "5.50%", "3.4"],
                ["/system/files/downloads/Bradford-factor-sheet.xlsx", "XLSX", "bradford factor calculator excel", "1,490", "24,100", "6.18%", "2.8"]
            ]
        }]
    },

    // 37. Drupal to DatoCMS Migration Analysis
    "drupal-dato-migration-analysis": {
        script: "reports/migrations/drupal_dato_migration_analysis.py",
        title: "Drupal to DatoCMS Migration Analysis: https://www.hr-inform.co.uk",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Platform classification (Drupal Legacy vs DatoCMS)",
        kpis: [
            { label: "Legacy Drupal Clicks", value: "31,420 (74.2%)" },
            { label: "New DatoCMS Clicks", value: "10,940 (25.8%)" },
            { label: "Active Drupal URLs", value: "842" },
            { label: "Active DatoCMS URLs", value: "184" }
        ],
        tables: [{
            title: "Legacy Drupal Pages to Migrate (with Top Queries)",
            columns: ["Legacy Drupal URL", "Clicks", "Impressions", "Unique Queries", "Top Driving Query"],
            rightAlign: [1, 2, 3],
            rows: [
                ["https://www.hr-inform.co.uk/templates-and-tools/probationary-periods", "1,420", "24,800", "88", "probation review template"],
                ["https://www.hr-inform.co.uk/templates-and-tools/medical-checks", "1,110", "19,400", "72", "employee health questionnaire template"],
                ["https://www.hr-inform.co.uk/employment-law/disciplinary-procedure", "890", "17,100", "64", "disciplinary procedure steps uk"]
            ]
        }]
    },

    // 38. Drupal to DatoCMS Migration Page-Level Report
    "drupal-dato-migration-page-level-report": {
        script: "reports/migrations/drupal_dato_migration_page_level_report.py",
        title: "Drupal to DatoCMS Page-Level Report (Unfiltered): https://www.hr-inform.co.uk",
        subtitle: "Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Top Drupal Pages with Proposed Clean DatoCMS Target URLs",
            columns: ["Legacy Drupal Page", "Clicks", "Impressions", "CTR", "Position", "Suggested DatoCMS Target URL"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["/templates-and-tools/probationary-periods", "1,890", "31,200", "6.06%", "2.8", "/resources/probation-review-template"],
                ["/templates-and-tools/medical-checks", "1,460", "25,900", "5.64%", "3.4", "/resources/employee-health-questionnaire-template"],
                ["/employment-law/grievance-handling", "980", "18,400", "5.33%", "4.1", "/guides/grievance-handling"]
            ]
        }]
    },

    // 39. Drupal to DatoCMS Top 50 Prioritisation Report
    "drupal-dato-migration-prioritisation-report": {
        script: "reports/migrations/drupal_dato_migration_prioritisation_report.py",
        title: "Top 50 Drupal to DatoCMS Migration Prioritisation Report",
        subtitle: "Property: https://www.hr-inform.co.uk | Period: 2026-11-01 to 2026-11-30 | Includes SEO Semantic Disconnect Audit",
        tables: [
            {
                title: "Top Prioritised Migration Queue",
                columns: ["Priority", "Legacy Drupal URL", "Clicks", "Primary Query", "Proposed DatoCMS URL"],
                rightAlign: [0, 2],
                rows: [
                    ["1", "/templates-and-tools/probationary-periods", "1,420", "probation review template", "/resources/probation-review-template"],
                    ["2", "/templates-and-tools/medical-checks", "1,110", "employee health questionnaire template", "/resources/employee-health-questionnaire-template"]
                ]
            },
            {
                title: "SEO Semantic Disconnect Audit",
                columns: ["Legacy URL", "Top Ranking Query", "Disconnect Reason & Recommendation"],
                rows: [
                    ["/templates-and-tools/medical-checks", "employee health questionnaire template", "URL slug says 'medical-checks' while users search for 'employee health questionnaire template'. Map to /resources/employee-health-questionnaire-template."]
                ]
            }
        ]
    },

    // 40. Drupal vs DatoCMS GSC Comparison Report
    "drupal-dato-gsc-comparison-report": {
        script: "reports/migrations/drupal_dato_gsc_comparison_report.py",
        title: "GSC Data Comparison: Page-Level (Unfiltered) vs Query-Level (Filtered)",
        subtitle: "Property: https://www.hr-inform.co.uk | Period: 2026-11-01 to 2026-11-30",
        kpis: [
            { label: "Unfiltered Page Clicks", value: "42,360" },
            { label: "Query-Filtered Clicks", value: "33,890" },
            { label: "Privacy-Masked Gap", value: "8,470 (20.0%)" }
        ],
        tables: [{
            title: "Directory Structure Comparison (Drupal vs DatoCMS)",
            columns: ["Directory Prefix", "Platform", "URLs", "Page-Level Clicks", "Query-Level Clicks", "Privacy Gap %"],
            rightAlign: [2, 3, 4, 5],
            rows: [
                ["/templates-and-tools/", "Legacy Drupal", "245", "18,420", "15,110", "18.0%"],
                ["/employment-law/", "Legacy Drupal", "412", "13,000", "9,980", "23.2%"],
                ["/resources/", "New DatoCMS", "184", "10,940", "8,800", "19.6%"]
            ]
        }]
    },

    // 41. DatoCMS Pages Performance Report
    "dato-pages-performance-report": {
        script: "reports/migrations/dato_pages_performance_report.py",
        title: "DatoCMS Pages Organic Performance Report: https://www.hr-inform.co.uk",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Live migrated DatoCMS URLs only",
        kpis: [
            { label: "Active DatoCMS Pages", value: "184" },
            { label: "DatoCMS Clicks", value: "10,940" },
            { label: "DatoCMS Impressions", value: "294,100" },
            { label: "Average CTR", value: "3.72%" }
        ],
        tables: [{
            title: "Top Performing DatoCMS Pages",
            columns: ["DatoCMS URL", "Clicks", "Impressions", "CTR", "Position", "Top Query"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["/resources/free-payslip-template", "2,410", "38,400", "6.28%", "2.3", "free payslip template uk"],
                ["/resources/annual-leave-policy", "1,620", "29,100", "5.57%", "3.1", "annual leave policy template"],
                ["/resources/return-to-work-interview-form", "1,190", "22,800", "5.22%", "3.5", "return to work form template"]
            ]
        }]
    },

    // 42. Proposed DatoCMS URLs (Alphabetical)
    "dato-suggested-urls-alphabetical-report": {
        script: "reports/migrations/dato_suggested_urls_alphabetical_report.py",
        title: "Proposed DatoCMS URLs (Alphabetical Mapping): https://www.hr-inform.co.uk",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Sorted A-Z by target DatoCMS slug",
        tables: [{
            title: "Alphabetical Target URL Directory",
            columns: ["Proposed DatoCMS URL (A-Z)", "Source Legacy Drupal URL", "Clicks", "Top Query"],
            rightAlign: [2],
            rows: [
                ["/guides/disciplinary-procedure", "/employment-law/disciplinary-procedure", "890", "disciplinary procedure steps uk"],
                ["/guides/grievance-handling", "/employment-law/grievance-handling", "760", "grievance procedure employer guide"],
                ["/resources/employee-health-questionnaire-template", "/templates-and-tools/medical-checks", "1,110", "employee health questionnaire template"],
                ["/resources/probation-review-template", "/templates-and-tools/probationary-periods", "1,420", "probation review template"]
            ]
        }]
    },

    // 43. HR-Inform Migration Index Generator
    "generate-migration-index": {
        script: "reports/migrations/generate_migration_index.py",
        title: "Drupal to DatoCMS Migration Reporting Hub: https://www.hr-inform.co.uk",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Central index portal linking local HTML and CSV migration outputs",
        linksTable: {
            title: "Linked Migration Reports in Output Folder",
            rows: [
                ["Top 1,000 Migration Intelligence Report", "Composite-scored candidate queue, redirects, and downloads.", "top-1000-migration-report-www-hr-inform-co-uk-2026-11-01-to-2026-11-30.html", "top-1000-migration-candidates-...csv"],
                ["Drupal to DatoCMS Migration Analysis", "Full Drupal vs Dato platform split with query context.", "drupal-dato-migration-analysis-www-hr-inform-co-uk-2026-11-01-to-2026-11-30.html", "drupal-dato-migration-analysis-...csv"],
                ["DatoCMS Pages Performance Report", "Post-migration tracking for live DatoCMS pages.", "dato-pages-performance-report-www-hr-inform-co-uk-2026-11-01-to-2026-11-30.html", "dato-pages-performance-report-...csv"],
                ["GSC Data Comparison Report", "Unfiltered page-level vs filtered query-level gap audit.", "gsc-data-comparison-www-hr-inform-co-uk-2026-11-01-to-2026-11-30.html", "gsc-data-comparison-...csv"]
            ]
        }
    },

    // 44. Library to Marketing Migration Analysis (Keywords + Page-Only)
    "library-marketing-migration-analysis-keywords": {
        script: "reports/migrations/library_marketing_migration_analysis.py (Standard Keyword-Level)",
        title: "Library to Marketing Migration Analysis (Keyword-Level): https://library.croneri.co.uk/",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Includes top driving search queries per Library URL",
        tables: [{
            title: "Library Articles Mapped to Proposed Marketing URLs (with Queries)",
            columns: ["Library URL", "Clicks", "Impressions", "Top Search Query", "Proposed Marketing URL (www.croneri.co.uk)"],
            rightAlign: [1, 2],
            rows: [
                ["/cch_uk/btr/104-200", "1,840", "41,200", "capital gains tax allowance uk", "https://www.croneri.co.uk/knowledge/tax/capital-gains-tax-allowance"],
                ["/cch_uk/hsw/210-150", "1,290", "32,800", "coshh risk assessment guide", "https://www.croneri.co.uk/knowledge/health-safety/coshh-risk-assessment"]
            ]
        }]
    },
    "library-marketing-migration-analysis-page-only": {
        script: "reports/migrations/library_marketing_migration_analysis.py (Page-Only Unfiltered)",
        title: "Library to Marketing Migration Analysis (Page-Only Unfiltered): https://library.croneri.co.uk/",
        subtitle: "Period: 2026-11-01 to 2026-11-30 | Full unfiltered page totals without GSC query privacy loss",
        tables: [{
            title: "Unfiltered Page-Level Library Traffic Mapped to Marketing URLs",
            columns: ["Library URL", "Total Clicks", "Total Impressions", "CTR", "Position", "Proposed Marketing URL"],
            rightAlign: [1, 2, 3, 4],
            rows: [
                ["/cch_uk/btr/104-200", "2,410", "54,800", "4.40%", "5.2", "https://www.croneri.co.uk/knowledge/tax/capital-gains-tax-allowance"],
                ["/cch_uk/hsw/210-150", "1,740", "44,100", "3.95%", "6.1", "https://www.croneri.co.uk/knowledge/health-safety/coshh-risk-assessment"]
            ]
        }]
    },

    // 45. Library to Marketing Prioritisation (Keywords + Page-Only)
    "library-marketing-migration-prioritisation-keywords": {
        script: "reports/migrations/library_marketing_migration_prioritisation_report.py (Keyword-Level)",
        title: "Library to Marketing Migration Prioritisation (Keyword-Level)",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30 | Includes Semantic Disconnect Audit",
        tables: [{
            title: "Prioritised Migration Queue (with Query Intent Context)",
            columns: ["Rank", "Library URL", "Clicks", "Primary Query", "Proposed Marketing URL"],
            rightAlign: [0, 2],
            rows: [
                ["1", "/cch_uk/btr/104-200", "1,840", "capital gains tax allowance uk", "https://www.croneri.co.uk/knowledge/tax/capital-gains-tax-allowance"],
                ["2", "/cch_uk/hsw/210-150", "1,290", "coshh risk assessment guide", "https://www.croneri.co.uk/knowledge/health-safety/coshh-risk-assessment"]
            ]
        }]
    },
    "library-marketing-migration-prioritisation-page-only": {
        script: "reports/migrations/library_marketing_migration_prioritisation_report.py (Page-Only)",
        title: "Library to Marketing Migration Prioritisation (Page-Only Unfiltered)",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Prioritised Migration Queue (by Unfiltered Page Clicks)",
            columns: ["Rank", "Library URL", "Unfiltered Clicks", "Unfiltered Impressions", "Proposed Marketing URL"],
            rightAlign: [0, 2, 3],
            rows: [
                ["1", "/cch_uk/btr/104-200", "2,410", "54,800", "https://www.croneri.co.uk/knowledge/tax/capital-gains-tax-allowance"],
                ["2", "/cch_uk/hsw/210-150", "1,740", "44,100", "https://www.croneri.co.uk/knowledge/health-safety/coshh-risk-assessment"]
            ]
        }]
    },

    // 46. Library Quick Links Performance (4 built-in variants)
    "library-quick-links-highlighted-keywords": {
        script: "reports/migrations/library_quick_links_performance_report.py (Highlighted - Keywords)",
        title: "Highlighted Quick Links Performance Report (Keywords)",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "Highlighted Quick Links with Top Driving Queries",
            columns: ["Quick Link Title", "Library URL", "Clicks", "Impressions", "Top Query"],
            rightAlign: [2, 3],
            rows: [
                ["Tax Rates & Tables", "/quick-links/tax-rates", "2,180", "39,400", "uk income tax bands 2026"],
                ["VAT Thresholds Hub", "/quick-links/vat-thresholds", "1,540", "28,900", "uk vat registration threshold"]
            ]
        }]
    },
    "library-quick-links-highlighted-page-only": {
        script: "reports/migrations/library_quick_links_performance_report.py (Highlighted - Page-Only)",
        title: "Highlighted Quick Links Performance Report (Page-Only)",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30 | Unfiltered totals",
        tables: [{
            title: "Highlighted Quick Links (Unfiltered Page Metrics)",
            columns: ["Quick Link Title", "Library URL", "Total Clicks", "Total Impressions", "CTR", "Position"],
            rightAlign: [2, 3, 4, 5],
            rows: [
                ["Tax Rates & Tables", "/quick-links/tax-rates", "2,890", "51,200", "5.64%", "3.4"],
                ["VAT Thresholds Hub", "/quick-links/vat-thresholds", "2,010", "37,600", "5.35%", "4.1"]
            ]
        }]
    },
    "library-quick-links-all-keywords": {
        script: "reports/migrations/library_quick_links_performance_report.py (All - Keywords)",
        title: "All Quick Links Performance Report (Keywords)",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30",
        tables: [{
            title: "All Quick Links with Top Driving Queries",
            columns: ["Quick Link Title", "Library URL", "Clicks", "Impressions", "Top Query"],
            rightAlign: [2, 3],
            rows: [
                ["Tax Rates & Tables", "/quick-links/tax-rates", "2,180", "39,400", "uk income tax bands 2026"],
                ["VAT Thresholds Hub", "/quick-links/vat-thresholds", "1,540", "28,900", "uk vat registration threshold"],
                ["National Minimum Wage", "/quick-links/minimum-wage", "940", "19,200", "national living wage rates uk"]
            ]
        }]
    },
    "library-quick-links-all-page-only": {
        script: "reports/migrations/library_quick_links_performance_report.py (All - Page-Only)",
        title: "All Quick Links Performance Report (Page-Only)",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30 | Unfiltered totals",
        tables: [{
            title: "All Quick Links (Unfiltered Page Metrics)",
            columns: ["Quick Link Title", "Library URL", "Total Clicks", "Total Impressions", "CTR", "Position"],
            rightAlign: [2, 3, 4, 5],
            rows: [
                ["Tax Rates & Tables", "/quick-links/tax-rates", "2,890", "51,200", "5.64%", "3.4"],
                ["VAT Thresholds Hub", "/quick-links/vat-thresholds", "2,010", "37,600", "5.35%", "4.1"],
                ["National Minimum Wage", "/quick-links/minimum-wage", "1,310", "26,400", "4.96%", "4.8"]
            ]
        }]
    },

    // 47. Library Migration Index Generator
    "generate-library-migration-index": {
        script: "reports/migrations/generate_library_migration_index.py",
        title: "Croner-i Library to Marketing Migration Index",
        subtitle: "Property: https://library.croneri.co.uk/ | Period: 2026-11-01 to 2026-11-30",
        linksTable: {
            title: "Linked Library Migration Reports in Output Folder",
            rows: [
                ["Library Migration Analysis (Keywords)", "Technical articles mapped to marketing URLs with queries.", "library-marketing-migration-analysis-library-croneri-co-uk-2026-11-01-to-2026-11-30.html", "library-marketing-migration-analysis-...csv"],
                ["Library Migration Analysis (Page-Only)", "Unfiltered page-level traffic totals.", "library-marketing-migration-analysis-page-only-library-croneri-co-uk-2026-11-01-to-2026-11-30.html", "library-marketing-migration-analysis-page-only-...csv"],
                ["Library Migration Prioritisation", "Scored migration queue with semantic disconnect audit.", "library-marketing-migration-prioritisation-report-library-croneri-co-uk-2026-11-01-to-2026-11-30.html", "library-marketing-migration-prioritisation-report-...csv"],
                ["Highlighted Quick Links Report", "Keyword and page-only performance for priority quick links.", "library-quick-links-highlighted-report-library-croneri-co-uk-2026-11-01-to-2026-11-30.html", "library-quick-links-highlighted-report-...csv"]
            ]
        }
    }
};
