import { useEffect, useState } from "react";
import { listBookings, updateBookingStatus } from "../api/bookingApi";

export default function ManageBookings() {
  const [rows, setRows] = useState([]);
  const refresh = () =>
    listBookings().then((r) => setRows(r.data.data || r.data));
  useEffect(refresh, []);

  const setStatus = async (id, status) => {
    await updateBookingStatus(id, status);
    refresh();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">All Bookings</h2>
      <div className="space-y-3">
        {rows.map((b) => (
          <div key={b.id} className="card flex items-center justify-between">
            <div>
              <div className="font-medium">{b.property.title}</div>
              <div className="text-sm text-gray-500">
                {b.start_date} → {b.end_date} · {b.guest.name} ({b.guest.email})
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">{b.status}</span>
              <button
                onClick={() => setStatus(b.id, "confirmed")}
                className="btn bg-green-600 text-white"
              >
                Confirm
              </button>
              <button
                onClick={() => setStatus(b.id, "rejected")}
                className="btn-danger"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
