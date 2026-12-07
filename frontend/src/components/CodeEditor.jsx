import { useRef } from "react";

function CodeEditor({ code, onChange, errorLine }) {
  const gutterRef = useRef(null);
  const lineCount = Math.max(code.split("\n").length, 1);

  // Keep the line numbers scrolled together with the text
  const handleScroll = (event) => {
    gutterRef.current.scrollTop = event.target.scrollTop;
  };

  // Make the Tab key insert 4 spaces instead of leaving the editor
  const handleKeyDown = (event) => {
    if (event.key !== "Tab") return;
    event.preventDefault();

    const textarea = event.target;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    onChange(code.slice(0, start) + "    " + code.slice(end));

    requestAnimationFrame(() => {
      textarea.selectionStart = textarea.selectionEnd = start + 4;
    });
  };

  return (
    <div className="editor">
      <div className="editor-gutter" ref={gutterRef}>
        {Array.from({ length: lineCount }, (_, index) => (
          <div
            key={index}
            className={index + 1 === errorLine ? "gutter-line error-line" : "gutter-line"}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <textarea
        className="editor-textarea"
        value={code}
        onChange={(event) => onChange(event.target.value)}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        placeholder="Paste or type your Python code here..."
        spellCheck="false"
        wrap="off"
      />
    </div>
  );
}

export default CodeEditor;