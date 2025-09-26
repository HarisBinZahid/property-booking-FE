import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthProvider, { useAuth } from "./context/AuthContext";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";
import Dashboard from "./pages/admin/Dashboard";
import Properties from "./pages/admin/Properties";
import Availability from "./pages/admin/Availability";
import Bookings from "./pages/admin/Bookings";

function Protected({ children, roles }) {
  const { user, loading } = useAuth(); // <-- use direct import, no require()
  if (loading) return <div className="p-6">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route
              path="/properties/:id"
              element={
                <Protected>
                  <PropertyDetails />
                </Protected>
              }
            />

            <Route
              path="/admin"
              element={
                <Protected roles={["admin"]}>
                  <Dashboard />
                </Protected>
              }
            />
            <Route
              path="/admin/properties"
              element={
                <Protected roles={["admin"]}>
                  <Properties />
                </Protected>
              }
            />
            <Route
              path="/admin/availability"
              element={
                <Protected roles={["admin"]}>
                  <Availability />
                </Protected>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <Protected roles={["admin"]}>
                  <Bookings />
                </Protected>
              }
            />
          </Route>

          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
