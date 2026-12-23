const css = `
  .prose-fn { font-size: 16.5px; line-height: 1.75; color: #1f2328; overflow-wrap: break-word; }
  .prose-fn > * + * { margin-top: 1.25em; }
  .prose-fn h2 { font-size: 1.4em; font-weight: 500; line-height: 1.3; margin-top: 2.2em; }
  .prose-fn h3 { font-size: 1.15em; font-weight: 500; margin-top: 1.8em; }
  .prose-fn a { color: #0969da; text-decoration: underline; text-underline-offset: 3px; }
  .prose-fn ul { list-style: disc; padding-left: 1.4em; }
  .prose-fn ol { list-style: decimal; padding-left: 1.4em; }
  .prose-fn blockquote { border-left: 3px solid #d0d7de; padding-left: 1em; color: #59636e; }
  .prose-fn img { display: block; max-width: 100%; height: auto; border-radius: 6px; }
  .prose-fn figcaption { margin-top: 0.6em; font-size: 13px; color: #59636e; }
  .prose-fn code { background: #f6f8fa; border-radius: 4px; padding: 0.15em 0.35em; font-size: 0.9em; }
  .prose-fn pre { background: #f6f8fa; border-radius: 6px; padding: 1em; overflow-x: auto; }
  .prose-fn pre code { padding: 0; }
  .prose-fn table { display: block; overflow-x: auto; border-collapse: collapse; font-size: 0.9em; }
  .prose-fn th, .prose-fn td { border: 1px solid #d0d7de; padding: 0.4em 0.8em; }
  .prose-fn hr { border-top: 1px solid #d0d7de; }
  .prose-fn .footnotes { margin-top: 3em; border-top: 1px solid #d0d7de; font-size: 14px; color: #59636e; }
  .prose-fn .sr-only { margin-top: 1.5em; position: static; width: auto; height: auto; clip: auto; font-size: 14px; }
`;

export default function ProseStyles() {
  return <style>{css}</style>;
}
