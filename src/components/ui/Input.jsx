export default function Input({ label, hint, className = "", ...props }) {
  return (
    <label className="block space-y-1">
      {label && <span className="label">{label}</span>}
      <input className={`input ${className}`} {...props} />
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </label>
  );
}
