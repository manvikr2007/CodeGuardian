function FunctionsTable({ functions, complexityFunctions }) {
  if (functions.length === 0) {
    return <p className="empty">No functions found in this code.</p>;
  }

  // Find the Radon result that belongs to a function (by line, then by name)
  const findComplexity = (fn) =>
    complexityFunctions.find((c) => c.line === fn.line) ||
    complexityFunctions.find((c) => c.name.split(".").pop() === fn.name);

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Function</th>
            <th>Lines</th>
            <th>Args</th>
            <th>Docstring</th>
            <th>Complexity</th>
            <th>Rank</th>
          </tr>
        </thead>
        <tbody>
          {functions.map((fn) => {
            const cx = findComplexity(fn);
            const displayName = fn.class_name
              ? `${fn.class_name}.${fn.name}`
              : fn.name;

            return (
              <tr key={`${fn.name}-${fn.line}`}>
                <td className="mono">
                  {fn.is_async ? "async " : ""}
                  {displayName}
                </td>
                <td>
                  {fn.line}-{fn.end_line}
                </td>
                <td>{fn.arg_count}</td>
                <td>{fn.has_docstring ? "Yes" : "No"}</td>
                <td>{cx ? cx.complexity : "-"}</td>
                <td>
                  {cx ? (
                    <span className={`rank rank-${cx.rank}`}>{cx.rank}</span>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default FunctionsTable;