"use client";

import { useEffect, useState } from "react";

const code = [
  [["const ", "k"], ["developer ", "v"], ["= {", "p"]],
  [["  name: ", "p"], ["'Saitip'", "s"], [",", "p"]],
  [["  role: ", "p"], ["'Web Developer'", "s"], [",", "p"]],
  [["  experience: ", "p"], ["'10+ years'", "s"], [",", "p"]],
  [["  stack: ", "p"], ["['PHP','WordPress','React','Next.js']", "s"], [",", "p"]],
  [["  seo: ", "p"], ["true", "k"], [",", "p"]],
  [["  available: ", "p"], ["true", "k"], [",", "p"]],
  [["};", "p"]],
];

const lineLen = (line) => line.reduce((n, [t]) => n + t.length, 0);
const total = code.reduce((n, l) => n + lineLen(l), 0);

export default function CodeWindow() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const t = setTimeout(
      () => setCount((c) => (c >= total ? 0 : c + 1)),
      count >= total ? 3500 : 45
    );
    return () => clearTimeout(t);
  }, [count]);

  let left = count;

  return (
    <div className="code-window">
      <div className="code-window__bar">
        <span /><span /><span />
        <em>developer.js</em>
      </div>

      <pre className="code-window__body">
        {code.map((line, i) => {
          const len = lineLen(line);
          const isCurrent = left > 0 && left <= len;
          const showCursor = isCurrent || (count >= total && i === code.length - 1);
          let remaining = left;
          left = Math.max(0, left - len);

          return (
            <div key={i} className="code-line">
              <b>{i + 1}</b>
              <code>
                {line.map(([text, cls], j) => {
                  const shown = text.slice(0, Math.max(0, remaining));
                  remaining -= text.length;
                  return <span key={j} className={`t-${cls}`}>{shown}</span>;
                })}
                {showCursor && <i className="code-cursor" />}
              </code>
            </div>
          );
        })}
      </pre>

      <div className="code-window__tags">
        {["PHP", "WordPress", "React.js", "Next.js", "SEO"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}