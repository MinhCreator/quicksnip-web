export default function Panel({ title, children }) {
  return (
    <div className="panel">
      <div className="panel-header">{title}</div>
      <div className="panel-body">{children}</div>
    </div>
  );
}

// Usage:
// <Panel title="Settings">
//   <p>Some content here</p>
// </Panel>
