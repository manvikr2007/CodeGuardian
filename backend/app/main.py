from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.analyzers.ast_analyzer import analyze_structure
from app.analyzers.complexity_analyzer import analyze_complexity
from app.analyzers.security_analyzer import analyze_security
from app.analyzers.syntax_checker import check_syntax
from app.schemas import AnalyzeRequest

app = FastAPI(
    title="CodeGuardian API",
    description="Python code analysis using AST, Radon and Bandit",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "CodeGuardian API"}


@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    code = request.code

    if not code.strip():
        raise HTTPException(status_code=400, detail="Please enter some Python code.")

    syntax_error = check_syntax(code)
    if syntax_error:
        return {
            "syntax": {"valid": False, "error": syntax_error},
            "summary": None,
            "functions": None,
            "classes": None,
            "imports": None,
            "complexity": None,
            "security": None,
        }

    try:
        structure = analyze_structure(code)
        complexity = analyze_complexity(code)
        security = analyze_security(code)
    except Exception as error:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {error}")

    return {
        "syntax": {"valid": True, "error": None},
        "summary": {
            "total_lines": structure["total_lines"],
            "function_count": len(structure["functions"]),
            "class_count": len(structure["classes"]),
            "import_count": len(structure["imports"]),
        },
        "functions": structure["functions"],
        "classes": structure["classes"],
        "imports": structure["imports"],
        "complexity": complexity,
        "security": security,
    }