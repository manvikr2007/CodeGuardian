import ast


class _Collector(ast.NodeVisitor):
    """Walks the syntax tree and records functions, classes and imports."""

    def __init__(self):
        self.functions = []
        self.classes = []
        self.imports = []
        # Tracks which class we are directly inside (None = not a method)
        self._scope_stack = []

    def visit_ClassDef(self, node):
        methods = [
            child
            for child in node.body
            if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef))
        ]
        self.classes.append(
            {
                "name": node.name,
                "line": node.lineno,
                "method_count": len(methods),
            }
        )
        self._scope_stack.append(node.name)
        self.generic_visit(node)
        self._scope_stack.pop()

    def _add_function(self, node, is_async):
        args = node.args
        arg_count = (
            len(args.posonlyargs)
            + len(args.args)
            + len(args.kwonlyargs)
            + (1 if args.vararg else 0)
            + (1 if args.kwarg else 0)
        )
        end_line = getattr(node, "end_lineno", node.lineno)
        self.functions.append(
            {
                "name": node.name,
                "class_name": self._scope_stack[-1] if self._scope_stack else None,
                "line": node.lineno,
                "end_line": end_line,
                "line_count": end_line - node.lineno + 1,
                "arg_count": arg_count,
                "is_async": is_async,
                "has_docstring": ast.get_docstring(node) is not None,
            }
        )

    def _visit_function(self, node, is_async):
        self._add_function(node, is_async)
        # Functions inside functions are not methods, so push None.
        self._scope_stack.append(None)
        self.generic_visit(node)
        self._scope_stack.pop()

    def visit_FunctionDef(self, node):
        self._visit_function(node, is_async=False)

    def visit_AsyncFunctionDef(self, node):
        self._visit_function(node, is_async=True)

    def visit_Import(self, node):
        for alias in node.names:
            self.imports.append(alias.name)

    def visit_ImportFrom(self, node):
        self.imports.append("." * node.level + (node.module or ""))


def analyze_structure(code: str) -> dict:
    """Parse the code and return its functions, classes and imports."""
    tree = ast.parse(code)
    collector = _Collector()
    collector.visit(tree)

    return {
        "total_lines": len(code.splitlines()),
        "functions": sorted(collector.functions, key=lambda f: f["line"]),
        "classes": sorted(collector.classes, key=lambda c: c["line"]),
        "imports": sorted(set(collector.imports)),
    }