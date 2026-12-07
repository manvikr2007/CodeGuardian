import { useState } from "react";
import { analyzeCode } from "./api";
import { SAMPLE_CODE } from "./sampleCode";
import { downloadReport } from "./report";
import CodeEditor from "./components/CodeEditor";
import SyntaxErrorBanner from "./components/SyntaxErrorBanner";
import SummaryCards from "./components/SummaryCards";
import FunctionsTable from "./components/FunctionsTable";
import SecurityPanel from "./components/SecurityPanel";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [analyzedCode, setAnalyzedCode] = useState(""); // code used for the report
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError("Please enter some Python code first.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await analyzeCode(code);
      setResult(data);
      setAnalyzedCode(code);
    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setResult(null);
    setError("");
  };

  const handleSample = () => {
    setCode(SAMPLE_CODE);
    setResult(null);
    setError("");
  };

  const syntaxError =
    result && !result.syntax.valid ? result.syntax.error : null;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>CodeGuardian</h1>
          <p>Python code analysis: syntax, complexity and security</p>
        </div>
      </header>

      <main className="layout">
        {/* LEFT: the code editor and buttons */}
        <section className="panel">
          <div className="panel-title">
            <h2>Code Editor</h2>
            <div className="button-row">
              <button className="btn btn-secondary" onClick={handleSample} disabled={loading}>
                Sample Code
              </button>
              <button className="btn btn-secondary" onClick={handleClear} disabled={loading}>
                Clear
              </button>
            </div>
          </div>

          <CodeEditor
            code={code}
            onChange={setCode}
            errorLine={syntaxError ? syntaxError.line : null}
          />

          <div className="button-row actions">
            <button className="btn btn-primary" onClick={handleAnalyze} disabled={loading}>
              {loading ? "Analyzing..." : "Analyze Code"}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => downloadReport(analyzedCode, result)}
              disabled={!result || loading}
            >
              Download Report
            </button>
          </div>
        </section>

        {/* RIGHT: the results dashboard */}
        <section className="results">
          {loading && (
            <div className="state-box">
              <div className="spinner" />
              <p>Analyzing your code...</p>
            </div>
          )}

          {!loading && error && (
            <div className="error-box">
              <strong>Something went wrong</strong>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && !result && (
            <div className="state-box">
              <p>
                Paste some Python code (or click <b>Sample Code</b>) and press{" "}
                <b>Analyze Code</b>.
              </p>
            </div>
          )}

          {!loading && syntaxError && <SyntaxErrorBanner error={syntaxError} />}

          {!loading && result && result.syntax.valid && (
            <>
              <p className="success">Syntax is valid.</p>

              <SummaryCards
                summary={result.summary}
                complexity={result.complexity}
                security={result.security}
              />

              <div className="panel">
                <h2>Functions and Complexity</h2>
                <FunctionsTable
                  functions={result.functions}
                  complexityFunctions={result.complexity.functions}
                />
              </div>

              <div className="panel">
                <h2>Security Issues</h2>
                <SecurityPanel security={result.security} />
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;