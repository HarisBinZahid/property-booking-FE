export function Card({ className = "", children }) {
  return (
    <div className={`card ${className}`}>
      <div className="card-body">{children}</div>
    </div>
  );
}
export function CardHeader({ title, actions }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h3 className="card-title">{title}</h3>
      <div className="flex items-center gap-2">{actions}</div>
    </div>
  );
}
