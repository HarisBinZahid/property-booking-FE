import { Link } from "react-router-dom";
export default function PropertyCard({ p }) {
  return (
    <div className="card">
      <img
        src={p.images?.[0]}
        alt={p.title}
        className="h-40 w-full object-cover rounded-xl"
      />
      <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
      <p className="text-sm text-gray-500">{p.location}</p>
      <div className="mt-2 font-medium">${p.price_per_night} / night</div>
      <Link
        to={`/properties/${p.id}`}
        className="mt-3 inline-block text-blue-600"
      >
        View
      </Link>
    </div>
  );
}
