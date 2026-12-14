/**
 * Renders authentic example HTML report previews inside documentation iframes
 * using Bootstrap 5 and Chart.js. Works natively over file:// with no server required.
 */
(function () {
    function esc(v) {
        return String(v == null ? "" : v)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function renderTable(tbl) {
        let html = "";
        if (tbl.title) {
            html += `<h2 class="section-heading">${esc(tbl.title)}</h2>`;
        }
        if (tbl.note) {
            html += `<p class="text-muted small mb-2">${esc(tbl.note)}</p>`;
        }
        html += `<div class="table-responsive mb-4"><table class="table table-striped table-bordered table-sm align-middle"><thead><tr>`;
        tbl.columns.forEach((col, i) => {
            const align = tbl.rightAlign && tbl.rightAlign.includes(i) ? " text-end" : "";
            html += `<th class="${align.trim()}">${esc(col)}</th>`;
        });
        html += `</tr></thead><tbody>`;
        tbl.rows.forEach(row => {
            html += `<tr>`;
            row.forEach((cell, i) => {
                const align = tbl.rightAlign && tbl.rightAlign.includes(i) ? "text-end" : "";
                if (cell && typeof cell === "object") {
                    const cls = [align, cell.cls || ""].filter(Boolean).join(" ");
                    html += `<td class="${cls}">${esc(cell.text)}</td>`;
                } else {
                    html += `<td class="${align}">${esc(cell)}</td>`;
                }
            });
            html += `</tr>`;
        });
        html += `</tbody></table></div>`;
        return html;
    }

    function renderAccordion(acc, idPrefix) {
        let html = `<h2 class="section-heading">${esc(acc.title)}</h2>`;
        html += `<div class="accordion mb-4" id="${idPrefix}">`;
        acc.items.forEach((item, idx) => {
            const cid = `${idPrefix}-${idx}`;
            const open = idx === 0;
            html += `
                <div class="accordion-item">
                    <h3 class="accordion-header">
                        <button class="accordion-button ${open ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#${cid}">
                            <span><strong>${esc(item.heading)}</strong> | ${esc(item.summary)}</span>
                        </button>
                    </h3>
                    <div id="${cid}" class="accordion-collapse collapse ${open ? "show" : ""}" data-bs-parent="#${idPrefix}">
                        <div class="accordion-body p-2">
                            ${renderTable({ columns: item.columns, rows: item.rows, rightAlign: item.rightAlign })}
                        </div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
        return html;
    }

    function mountCharts(charts) {
        if (!charts || !charts.length || typeof Chart === "undefined") return;
        charts.forEach((cfg, idx) => {
            const el = document.getElementById(`example-chart-${idx}`);
            if (!el) return;
            const scales = cfg.dualAxis ? {
                y: { type: "linear", position: "left", beginAtZero: true, title: { display: Boolean(cfg.yLabel), text: cfg.yLabel || "" } },
                y1: { type: "linear", position: "right", beginAtZero: true, grid: { drawOnChartArea: false }, title: { display: Boolean(cfg.y1Label), text: cfg.y1Label || "" } }
            } : {
                x: { stacked: Boolean(cfg.stacked) },
                y: { stacked: Boolean(cfg.stacked), beginAtZero: true, title: { display: Boolean(cfg.yLabel), text: cfg.yLabel || "" } }
            };
            new Chart(el, {
                type: cfg.type || "line",
                data: { labels: cfg.labels, datasets: cfg.datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { mode: "index", intersect: false },
                    scales: scales,
                    plugins: { legend: { position: "bottom" } }
                }
            });
        });
    }

    window.renderExampleReport = function (exampleId) {
        const registry = Object.assign({}, window.EXAMPLE_REPORTS_CORE || {}, window.EXAMPLE_REPORTS_MIGRATIONS || {});
        const spec = registry[exampleId];
        const root = document.getElementById("report-root");
        if (!spec || !root) {
            if (root) root.innerHTML = `<div class="alert alert-warning">Example specification not found for: ${esc(exampleId)}</div>`;
            return;
        }

        document.title = spec.title + " (Example Output)";

        let html = `
            <div class="example-banner">
                <strong>Example Output (Synthetic Data):</strong> Representative preview generated to match the layout and columns of <code>${esc(spec.script)}</code>.
            </div>
            <header class="report-header">
                <h1>${esc(spec.title)}</h1>
                <p class="text-muted mb-0">${esc(spec.subtitle)}</p>
            </header>
        `;

        if (spec.kpis && spec.kpis.length) {
            html += `<div class="table-responsive mb-4"><table class="table table-bordered table-sm mb-0"><thead class="table-light"><tr>`;
            spec.kpis.forEach(k => { html += `<th>${esc(k.label)}</th>`; });
            html += `</tr></thead><tbody><tr>`;
            spec.kpis.forEach(k => { html += `<td class="fs-5 fw-semibold">${esc(k.value)}</td>`; });
            html += `</tr></tbody></table></div>`;
        }

        if (spec.preBlock) {
            html += `<h2 class="section-heading">${esc(spec.preBlock.title)}</h2>`;
            html += `<pre class="p-3 bg-light border rounded small mb-4">${esc(spec.preBlock.content)}</pre>`;
        }

        if (spec.charts && spec.charts.length) {
            spec.charts.forEach((c, idx) => {
                html += `
                    <div class="border rounded p-3 mb-4 bg-white">
                        <h2 class="h6 fw-bold mb-2">${esc(c.title)}</h2>
                        <div style="height: ${c.height || 260}px; position: relative;">
                            <canvas id="example-chart-${idx}"></canvas>
                        </div>
                    </div>
                `;
            });
        }

        if (spec.tables && spec.tables.length) {
            spec.tables.forEach(t => { html += renderTable(t); });
        }

        if (spec.accordion) {
            html += renderAccordion(spec.accordion, "exampleAccordion");
        }

        if (spec.linksTable) {
            html += `<h2 class="section-heading">${esc(spec.linksTable.title)}</h2>`;
            html += `<div class="table-responsive mb-4"><table class="table table-bordered table-sm"><thead><tr><th>Report</th><th>HTML Output</th><th>CSV Export</th></tr></thead><tbody>`;
            spec.linksTable.rows.forEach(r => {
                html += `<tr><td><strong>${esc(r[0])}</strong><br><span class="small text-muted">${esc(r[1])}</span></td><td><code>${esc(r[2])}</code></td><td><code>${esc(r[3])}</code></td></tr>`;
            });
            html += `</tbody></table></div>`;
        }

        if (spec.notes) {
            html += `<section class="card mt-4 border-secondary-subtle"><div class="card-header bg-light"><h2 class="h6 mb-0">${esc(spec.notes.title)}</h2></div><div class="card-body small text-secondary">`;
            if (spec.notes.intro) {
                html += `<p class="mb-2">${esc(spec.notes.intro)}</p>`;
            }
            if (spec.notes.items && spec.notes.items.length) {
                html += `<ul class="mb-0">`;
                spec.notes.items.forEach(item => {
                    html += `<li><strong>${esc(item.label)}:</strong> ${esc(item.text)}</li>`;
                });
                html += `</ul>`;
            }
            html += `</div></section>`;
        }

        html += `<footer class="text-center text-muted small border-top pt-3 mt-4">Example report output generated for GSC Exporter documentation.</footer>`;
        root.innerHTML = html;

        mountCharts(spec.charts);
    };
})();
