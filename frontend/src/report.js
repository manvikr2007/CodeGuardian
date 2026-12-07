function addSection(lines, title) {
  lines.push("", title, "-".repeat(title.length));
}

export function buildReport(code, result) {
  const lines = [];
  lines.push("CODEGUARDIAN ANALYSIS REPORT");
  lines.push(`Generated: ${new Date().toLocaleString()}`);

  // Case 1: the code has a syntax error
  if (!result.syntax.valid) {
    const err = result.syntax.error;
    addSection(lines, "SYNTAX ERROR");
    lines.push(`Line ${err.line}, column ${err.column}: ${err.message}`);
    if (err.text) lines.push(`Code: ${err.text}`);
  } else {
    // Case 2: the code is valid
    const { summary, complexity, security } = result;

    addSection(lines, "SUMMARY");
    lines.push(`Lines of code: ${summary.total_lines}`);
    lines.push(`Functions: ${summary.function_count}`);
    lines.push(`Classes: ${summary.class_count}`);
    lines.push(`Imports: ${result.imports.join(", ") || "none"}`);
    lines.push(
      `Average complexity: ${complexity.average ?? "N/A"} (rank ${complexity.average_rank ?? "N/A"})`
    );
    lines.push(
      `Maintainability index: ${complexity.maintainability_index ?? "N/A"} (rank ${complexity.maintainability_rank ?? "N/A"})`
    );

    addSection(lines, "FUNCTIONS AND COMPLEXITY");
    if (complexity.functions.length === 0) {
      lines.push("No functions found.");
    }
    complexity.functions.forEach((f) => {
      lines.push(
        `${f.name} (lines ${f.line}-${f.end_line}): complexity ${f.complexity}, rank ${f.rank}`
      );
    });

    addSection(lines, "SECURITY ISSUES");
    lines.push(
      `Total: ${security.issue_count} (High: ${security.by_severity.HIGH}, Medium: ${security.by_severity.MEDIUM}, Low: ${security.by_severity.LOW})`
    );
    security.issues.forEach((issue) => {
      lines.push("");
      lines.push(
        `[${issue.severity}] ${issue.test_id} - ${issue.name} (line ${issue.line})`
      );
      lines.push(`  ${issue.message}`);
    });
  }

  addSection(lines, "ANALYZED CODE");
  lines.push(code);

  return lines.join("\n");
}

export function downloadReport(code, result) {
  const text = buildReport(code, result);
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "codeguardian-report.txt";
  link.click();

  URL.revokeObjectURL(url);
}