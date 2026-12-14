#!/usr/bin/env bash
#
# Backfills monthly summary CSVs for a Google Search Console property across
# complete calendar months and generates the Historical Summary Report.
# Uses British English and standard project conventions.

set -euo pipefail

# Default options
MONTHS=16
SKIP_WARM=false
DRY_RUN=false
SITE_URL=""

show_help() {
    cat <<'EOF'
Usage:
  ./backfill.sh <site_url> [options]

Description:
  Backfills historical Google Search Console performance data for a single
  property by:
    1. Warming the local GSC cache for the requested number of complete months.
    2. Running reports/monthly_summary_report.py for each complete month to
       generate the individual monthly summary CSVs.
    3. Running reports/historical_summary_report.py to collate all monthly CSVs
       into a single historical CSV and HTML trend report with charts.

Arguments:
  site_url            The canonical GSC property URL, for example:
                      https://app.croneri.co.uk/ or sc-domain:croner.co.uk

Options:
  --months N          Number of complete calendar months to backfill (default: 16).
  --skip-warm         Skip running utilities/cache_warmer.py before backfilling.
  --dry-run           Print the commands that would run without executing them.
  -h, --help          Show this help message and exit.

Examples:
  ./backfill.sh https://app.croneri.co.uk/
  ./backfill.sh sc-domain:croner.co.uk --months 6
  ./backfill.sh https://app.croneri.co.uk/ --skip-warm
  ./backfill.sh https://app.croneri.co.uk/ --months 3 --dry-run
EOF
}

# Show help if run without arguments
if [[ "$#" -eq 0 ]]; then
    show_help
    exit 0
fi

# Parse arguments
while [[ "$#" -gt 0 ]]; do
    case "$1" in
        -h|--help)
            show_help
            exit 0
            ;;
        --months)
            if [[ "$#" -lt 2 ]] || ! [[ "$2" =~ ^[1-9][0-9]*$ ]]; then
                echo "Error: --months requires a positive integer." >&2
                exit 1
            fi
            MONTHS="$2"
            shift 2
            ;;
        --skip-warm)
            SKIP_WARM=true
            shift
            ;;
        --dry-run)
            DRY_RUN=true
            shift
            ;;
        -*)
            echo "Error: Unknown option '$1'." >&2
            echo "Run './backfill.sh --help' for usage." >&2
            exit 1
            ;;
        *)
            if [[ -n "$SITE_URL" ]]; then
                echo "Error: Only one site URL may be provided (received extra argument '$1')." >&2
                echo "Run './backfill.sh --help' for usage." >&2
                exit 1
            fi
            SITE_URL="$1"
            shift
            ;;
    esac
done

if [[ -z "$SITE_URL" ]]; then
    echo "Error: A site URL is required." >&2
    echo "" >&2
    show_help
    exit 1
fi

# Navigate to repository root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Resolve Python interpreter (prefer active virtualenv, then local venvs, then PATH)
PYTHON_BIN=""
for candidate in \
    "${VIRTUAL_ENV:+$VIRTUAL_ENV/bin/python}" \
    "${VIRTUAL_ENV:+$VIRTUAL_ENV/Scripts/python.exe}" \
    ".venv/bin/python" \
    ".venv/Scripts/python.exe" \
    "venv/bin/python" \
    "venv/Scripts/python.exe" \
    "python" \
    "python3"; do
    [[ -z "$candidate" ]] && continue
    if ([[ -x "$candidate" ]] || command -v "$candidate" >/dev/null 2>&1) && "$candidate" --version >/dev/null 2>&1; then
        PYTHON_BIN="$candidate"
        break
    fi
done

if [[ -z "$PYTHON_BIN" ]]; then
    echo "Error: Python interpreter not found." >&2
    exit 1
fi

run_cmd() {
    if [[ "$DRY_RUN" = true ]]; then
        printf '[dry-run] %q' "$1"
        shift
        for arg in "$@"; do
            printf ' %q' "$arg"
        done
        printf '\n'
    else
        "$@"
    fi
}

# Generate exact complete calendar month start/end pairs (oldest to newest)
MONTH_RANGES=()
while IFS= read -r line; do
    line="${line%$'\r'}"
    [[ -n "$line" ]] && MONTH_RANGES+=("$line")
done < <("$PYTHON_BIN" - "$MONTHS" <<'PY'
import calendar
import sys
from datetime import date

months = int(sys.argv[1])
today = date.today()
year, month = today.year, today.month
pairs = []
for _ in range(months):
    month -= 1
    if month == 0:
        month = 12
        year -= 1
    last_day = calendar.monthrange(year, month)[1]
    pairs.append((f"{year:04d}-{month:02d}-01", f"{year:04d}-{month:02d}-{last_day:02d}"))

for start_str, end_str in reversed(pairs):
    print(f"{start_str} {end_str}")
PY
)

echo "========================================================================"
echo "GSC Historical Summary Backfill"
echo "Site:   $SITE_URL"
echo "Months: $MONTHS complete calendar months"
echo "Python: $PYTHON_BIN"
echo "========================================================================"

# Step 1: Warm cache
if [[ "$SKIP_WARM" = false ]]; then
    echo ""
    echo "[1/3] Warming GSC cache ($MONTHS months)..."
    run_cmd "$PYTHON_BIN" utilities/cache_warmer.py "$SITE_URL" --months "$MONTHS"
else
    echo ""
    echo "[1/3] Skipping cache warmer (--skip-warm)."
fi

# Step 2: Generate monthly summary CSVs for each complete month
echo ""
echo "[2/3] Generating monthly summary reports..."
TOTAL="${#MONTH_RANGES[@]}"
INDEX=0
for range in "${MONTH_RANGES[@]}"; do
    INDEX=$((INDEX + 1))
    read -r START_DATE END_DATE <<< "$range"
    echo "  [$INDEX/$TOTAL] $START_DATE to $END_DATE"
    run_cmd "$PYTHON_BIN" reports/monthly_summary_report.py "$SITE_URL" --start-date "$START_DATE" --end-date "$END_DATE"
done

# Step 3: Collate into historical summary report
echo ""
echo "[3/3] Generating historical summary report..."
run_cmd "$PYTHON_BIN" reports/historical_summary_report.py "$SITE_URL"

echo ""
echo "========================================================================"
echo "Backfill complete for $SITE_URL"
echo "========================================================================"
