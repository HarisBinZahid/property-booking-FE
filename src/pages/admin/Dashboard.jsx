import { useEffect, useState } from "react";
import { listProperties } from "../../api/propertyApi";
import { myBookings } from "../../api/bookingApi";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

export default function Dashboard() {
  const [stats, setStats] = useState({ props: 0, bookings: 0 });
  useEffect(() => {
    Promise.all([listProperties(), myBookings()]).then(([p, b]) =>
      setStats({
        props: (p.data.data || p.data).length,
        bookings: b.data.length,
      })
    );
  }, []);
  return (
    <div className="section grid grid-cols-1 gap-6 md:grid-cols-3">
      <Card>
        <CardHeader title="Properties" />
        <div className="text-3xl font-semibold">{stats.props}</div>
        <p className="text-sm text-slate-600">Active listings</p>
      </Card>
      <Card>
        <CardHeader title="My Bookings" />
        <div className="text-3xl font-semibold">{stats.bookings}</div>
        <p className="text-sm text-slate-600">Requests created</p>
      </Card>
      <Card>
        <CardHeader title="System" />
        <p className="text-sm text-slate-600">
          Laravel + React + Sanctum (token)
        </p>
        <div className="mt-2">
          <Badge>Healthy</Badge>
        </div>
      </Card>
    </div>
  );
}
