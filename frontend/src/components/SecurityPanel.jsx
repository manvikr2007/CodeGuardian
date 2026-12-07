function SecurityPanel({ security }) {
  if (security.issue_count === 0) {
    return (
      <p className="success">
        Bandit found no security issues in this code.
      </p>
    );
  }

  const { HIGH, MEDIUM, LOW } = security.by_severity;

  return (
    <div>
      <div className="severity-counts">
        <span className="badge sev-HIGH">High: {HIGH}</span>
        <span className="badge sev-MEDIUM">Medium: {MEDIUM}</span>
        <span className="badge sev-LOW">Low: {LOW}</span>
      </div>

      {security.issues.map((issue, index) => (
        <div className="issue" key={`${issue.test_id}-${issue.line}-${index}`}>
          <div className="issue-head">
            <span className={`badge sev-${issue.severity}`}>
              {issue.severity}
            </span>
            <strong>{issue.test_id}</strong>
            <span className="muted">{issue.name}</span>
            <span className="issue-line">Line {issue.line}</span>
          </div>
          <p>{issue.message}</p>
          {issue.code && <pre>{issue.code}</pre>}
          {issue.more_info && (
            <a href={issue.more_info} target="_blank" rel="noreferrer">
              Learn more
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export default SecurityPanel;