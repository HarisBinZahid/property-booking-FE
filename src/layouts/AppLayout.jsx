import { Outlet, Link, useLocation } from "react-router-dom";
import NavBar from "../components/ui/NavBar";
import SideNav from "../components/ui/SideNav";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  return (
    <div className="shell">
      <NavBar />
      <div className="container-page grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
        {user?.role === "admin" && (
          <aside className="md:col-span-3 lg:col-span-2">
            <SideNav pathname={pathname} />
          </aside>
        )}
        <main
          className={
            user?.role === "admin"
              ? "md:col-span-9 lg:col-span-10"
              : "md:col-span-12"
          }
        >
          <Outlet />
        </main>
      </div>
      <footer className="mt-10 border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        Property Booking · Laravel + React · Tailwind UI
      </footer>
    </div>
  );
}
