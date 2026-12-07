import json
import os
import subprocess
import sys
import tempfile


def analyze_security(code: str) -> dict:
    """Run Bandit on the code and return the issues it finds."""
    with tempfile.TemporaryDirectory() as temp_dir:
        file_path = os.path.join(temp_dir, "submitted_code.py")
        with open(file_path, "w", encoding="utf-8") as file:
            file.write(code)

        result = subprocess.run(
            [sys.executable, "-m", "bandit", "-f", "json", file_path],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=30,
            env={**os.environ, "PYTHONIOENCODING": "utf-8"},
        )

    # Bandit exits with 0 (no issues) or 1 (issues found). Both are fine.
    try:
        data = json.loads(result.stdout)
    except json.JSONDecodeError:
        raise RuntimeError(f"Bandit failed: {result.stderr.strip()[:300]}")

    issues = []
    by_severity = {"HIGH": 0, "MEDIUM": 0, "LOW": 0}

    for item in data.get("results", []):
        severity = item.get("issue_severity", "LOW")
        by_severity[severity] = by_severity.get(severity, 0) + 1
        issues.append(
            {
                "test_id": item.get("test_id"),
                "name": item.get("test_name"),
                "severity": severity,
                "confidence": item.get("issue_confidence"),
                "line": item.get("line_number"),
                "message": item.get("issue_text"),
                "code": (item.get("code") or "").strip(),
                "more_info": item.get("more_info"),
            }
        )

    issues.sort(key=lambda i: i["line"] or 0)

    return {
        "issue_count": len(issues),
        "by_severity": by_severity,
        "issues": issues,
    }