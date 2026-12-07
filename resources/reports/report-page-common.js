/**
 * Shared interactive command-line builder for dedicated report documentation pages.
 * Initial domains are sourced from config/properties.json, with free-text override support.
 */
(function () {
    const CONFIG_PROPERTIES = [
        { name: "Accountancy Daily", siteUrl: "sc-domain:accountancydaily.co" },
        { name: "Croner", siteUrl: "sc-domain:croner.co.uk" },
        { name: "Croner Taxwise", siteUrl: "sc-domain:cronertaxwise.com" },
        { name: "Croner-i Corporate", siteUrl: "https://www.croneri.co.uk/" },
        { name: "Croner-i App", siteUrl: "https://app.croneri.co.uk/" },
        { name: "Croner-i Learning", siteUrl: "https://learning.croneri.co.uk" },
        { name: "Croner-i Library", siteUrl: "https://library.croneri.co.uk/" },
        { name: "Croner-i Pages (Marketo)", siteUrl: "https://pages.croneri.co.uk/" },
        { name: "Employer Advice", siteUrl: "sc-domain:employeradvice.org" },
        { name: "HR-inform UK", siteUrl: "sc-domain:hr-inform.co.uk" }
    ];

    function getPropertyParts(siteUrl) {
        let dir = "";
        if (siteUrl.startsWith("sc-domain:")) {
            dir = siteUrl.replace("sc-domain:", "sc-domain.");
        } else {
            try {
                const parsed = new URL(siteUrl);
                dir = parsed.host || siteUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
            } catch (e) {
                dir = siteUrl.replace(/^\/+|\/+$/g, "").replace(/:/g, ".");
            }
        }
        const slug = dir.replace(/\./g, "-");
        return { dir: dir || "sc-domain.example.com", slug: slug || "sc-domain-example-com" };
    }

    function initReportPage() {
        const selectEl = document.getElementById("propertySelect");
        const overrideEl = document.getElementById("propertyOverride");
        const activeLabelEl = document.getElementById("activePropertyLabel");
        if (!selectEl || !overrideEl) return;

        const defaultProp = selectEl.getAttribute("data-default") || CONFIG_PROPERTIES[0].siteUrl;
        let matchedDefault = false;

        CONFIG_PROPERTIES.forEach(prop => {
            const opt = document.createElement("option");
            opt.value = prop.siteUrl;
            opt.textContent = `${prop.name} (${prop.siteUrl})`;
            if (prop.siteUrl === defaultProp) {
                opt.selected = true;
                matchedDefault = true;
            }
            selectEl.appendChild(opt);
        });

        // If a report defaults to a URL-prefix property not identically listed (e.g. https://www.hr-inform.co.uk),
        // pre-populate the override box so the initial command reflects the report's actual default.
        if (!matchedDefault && defaultProp) {
            overrideEl.value = defaultProp;
        }

        function resolveSite() {
            const custom = overrideEl.value.trim();
            return custom || selectEl.value;
        }

        function updateAll() {
            const site = resolveSite();
            const parts = getPropertyParts(site);

            if (activeLabelEl) {
                activeLabelEl.textContent = site;
            }

            document.querySelectorAll("[data-cmd-template]").forEach(el => {
                const tpl = el.getAttribute("data-cmd-template");
                el.textContent = tpl
                    .replace(/\{SITE\}/g, site)
                    .replace(/\{DIR\}/g, parts.dir)
                    .replace(/\{SLUG\}/g, parts.slug);
            });

            document.querySelectorAll("[data-path-template]").forEach(el => {
                const tpl = el.getAttribute("data-path-template");
                el.textContent = tpl
                    .replace(/\{SITE\}/g, site)
                    .replace(/\{DIR\}/g, parts.dir)
                    .replace(/\{SLUG\}/g, parts.slug);
            });
        }

        selectEl.addEventListener("change", () => {
            overrideEl.value = "";
            updateAll();
        });
        overrideEl.addEventListener("input", updateAll);

        document.querySelectorAll(".copy-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const row = btn.closest(".cmd-row");
                const codeEl = row ? row.querySelector("code") : null;
                if (!codeEl) return;
                navigator.clipboard.writeText(codeEl.textContent).then(() => {
                    const prev = btn.textContent;
                    btn.textContent = "Copied";
                    setTimeout(() => {
                        btn.textContent = prev;
                    }, 1200);
                });
            });
        });

        updateAll();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initReportPage);
    } else {
        initReportPage();
    }
})();
