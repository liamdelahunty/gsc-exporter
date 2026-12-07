"""
Syncs the initial property dropdown list in resources/reports/report-page-common.js
directly from config/properties.json so all 47 dedicated report resource pages stay up to date.
"""
import json
import os
import re


def sync_properties(config_path="config/properties.json", js_path="resources/reports/report-page-common.js"):
    if not os.path.exists(config_path):
        raise FileNotFoundError(f"Property configuration not found: {config_path}")
    if not os.path.exists(js_path):
        raise FileNotFoundError(f"Shared JS helper not found: {js_path}")

    with open(config_path, "r", encoding="utf-8") as fh:
        properties = json.load(fh)

    lines = ["    const CONFIG_PROPERTIES = ["]
    for idx, prop in enumerate(properties):
        comma = "," if idx < len(properties) - 1 else ""
        name = json.dumps(prop.get("name", prop.get("siteUrl", "")))
        site_url = json.dumps(prop.get("siteUrl", ""))
        lines.append(f"        {{ name: {name}, siteUrl: {site_url} }}{comma}")
    lines.append("    ];")
    replacement = "\n".join(lines)

    with open(js_path, "r", encoding="utf-8") as fh:
        js_src = fh.read()

    pattern = re.compile(r"    const CONFIG_PROPERTIES = \[.*?\];", re.DOTALL)
    if not pattern.search(js_src):
        raise ValueError(f"Could not locate CONFIG_PROPERTIES block in {js_path}")

    updated = pattern.sub(replacement, js_src, count=1)
    with open(js_path, "w", encoding="utf-8") as fh:
        fh.write(updated)

    print(f"Synced {len(properties)} properties from {config_path} into {js_path}")


if __name__ == "__main__":
    sync_properties()
