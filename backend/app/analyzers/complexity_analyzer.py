from radon.complexity import cc_rank, cc_visit
from radon.metrics import mi_rank, mi_visit


def _flatten(blocks):
    """Radon nests methods and inner functions; this lists them all flat."""
    for block in blocks:
        yield block
        yield from _flatten(getattr(block, "methods", []))
        yield from _flatten(getattr(block, "closures", []))


def analyze_complexity(code: str) -> dict:
    """Run Radon on the code and return per-function complexity."""
    functions = []
    seen = set()

    for block in _flatten(cc_visit(code)):
        if block.letter == "C":  # skip class blocks, we only want functions
            continue
        key = (block.fullname, block.lineno)
        if key in seen:
            continue
        seen.add(key)

        functions.append(
            {
                "name": block.fullname,
                "line": block.lineno,
                "end_line": block.endline,
                "complexity": block.complexity,
                "rank": cc_rank(block.complexity),
            }
        )

    functions.sort(key=lambda f: f["line"])

    average = None
    average_rank = None
    if functions:
        average = round(sum(f["complexity"] for f in functions) / len(functions), 2)
        average_rank = cc_rank(average)

    try:
        mi_score = round(mi_visit(code, multi=True), 2)
        mi_grade = mi_rank(mi_score)
    except Exception:
        mi_score = None
        mi_grade = None

    return {
        "average": average,
        "average_rank": average_rank,
        "maintainability_index": mi_score,
        "maintainability_rank": mi_grade,
        "functions": functions,
    }