import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between">
        <Link to="/" className="text-base font-semibold">
          Property Booking
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/" className="text-slate-700 hover:text-slate-900">
            Home
          </Link>
          {user?.role === "admin" && (
            <>
              <Link to="/admin" className="text-slate-700 hover:text-slate-900">
                Dashboard
              </Link>
              <Link
                to="/admin/properties"
                className="text-slate-700 hover:text-slate-900"
              >
                Properties
              </Link>
              <Link
                to="/admin/availability"
                className="text-slate-700 hover:text-slate-900"
              >
                Availability
              </Link>
              <Link
                to="/admin/bookings"
                className="text-slate-700 hover:text-slate-900"
              >
                Bookings
              </Link>
            </>
          )}
          {!user ? (
            <Link to="/login">
              <Button variant="primary">Login</Button>
            </Link>
          ) : (
            <Button variant="ghost" onClick={logout}>
              Logout
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
