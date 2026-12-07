function SyntaxErrorBanner({ error }) {
  return (
    <div className="syntax-error">
      <h2>Syntax error on line {error.line}</h2>
      <p>
        {error.message}
        {error.column ? ` (column ${error.column})` : ""}
      </p>
      {error.text && <pre>{error.text}</pre>}
      <p className="hint">
        Fix the syntax error and click Analyze Code again. Complexity and
        security checks only run on code that is valid Python.
      </p>
    </div>
  );
}

export default SyntaxErrorBanner;