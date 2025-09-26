import { useEffect, useState } from "react";
import { listBookings, updateBookingStatus } from "../../api/bookingApi";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function Bookings() {
  const [rows, setRows] = useState([]);
  const refresh = () =>
    listBookings().then((r) => setRows(r.data.data || r.data));
  useEffect(() => {
    refresh();
  }, []);

  const setStatus = async (id, status) => {
    await updateBookingStatus(id, status);
    refresh();
  };

  return (
    <div className="section">
      <Card>
        <CardHeader title="Bookings" />
        <div className="space-y-3">
          {rows.map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4"
            >
              <div>
                <div className="font-medium">{b.property?.title}</div>
                <div className="text-xs text-slate-600">
                  {b.start_date} → {b.end_date} · {b.guest.name} (
                  {b.guest.email})
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  color={
                    b.status === "confirmed"
                      ? "green"
                      : b.status === "rejected"
                      ? "red"
                      : "yellow"
                  }
                >
                  {b.status}
                </Badge>
                <Button onClick={() => setStatus(b.id, "confirmed")}>
                  Confirm
                </Button>
                <Button
                  variant="danger"
                  onClick={() => setStatus(b.id, "rejected")}
                >
                  Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
