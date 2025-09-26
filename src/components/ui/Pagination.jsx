export default function Pagination({ page = 1, total = 1, onChange }) {
  const prev = () => onChange(Math.max(1, page - 1));
  const next = () => onChange(Math.min(total, page + 1));
  return (
    <div className="mt-4 flex items-center justify-between text-sm">
      <button onClick={prev} className="btn-ghost">
        Previous
      </button>
      <span className="text-slate-600">
        Page {page} of {total}
      </span>
      <button onClick={next} className="btn-ghost">
        Next
      </button>
    </div>
  );
}
