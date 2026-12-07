import ast
from typing import Optional


def check_syntax(code: str) -> Optional[dict]:
    """
    Try to parse the code with Python's ast module.
    Returns None if the syntax is valid, otherwise a dict describing the error.
    """
    try:
        ast.parse(code)
        return None
    except SyntaxError as error:
        return {
            "message": error.msg,
            "line": error.lineno,
            "column": error.offset,
            "text": (error.text or "").rstrip(),
        }