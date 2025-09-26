import { Link } from "react-router-dom";

const items = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/properties", label: "Properties" },
  { to: "/admin/availability", label: "Availability" },
  { to: "/admin/bookings", label: "Bookings" },
];
export default function SideNav({ pathname = "" }) {
  return (
    <nav className="card sticky top-20">
      <ul className="card-body space-y-1">
        {items.map((i) => {
          const active = pathname === i.to;
          return (
            <li key={i.to}>
              <Link
                to={i.to}
                className={`block rounded-md px-3 py-2 text-sm ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {i.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
