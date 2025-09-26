import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProperty } from "../api/propertyApi";
import { createBooking } from "../api/bookingApi";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function PropertyDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [form, setForm] = useState({ start_date: "", end_date: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getProperty(id).then((r) => setP(r.data));
  }, [id]);

  const submit = async () => {
    try {
      await createBooking({ property_id: id, ...form });
      setMsg("Booking requested. Await confirmation.");
    } catch (e) {
      setMsg(e.response?.data?.message || "Failed");
    }
  };

  if (!p) return <div className="section">Loading...</div>;

  return (
    <div className="section grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="card overflow-hidden">
        <img src={p.images?.[0]} className="h-72 w-full object-cover" />
        <div className="card-body">
          <h1 className="text-xl font-semibold">{p.title}</h1>
          <p className="text-slate-600">{p.location}</p>
          <p className="mt-3 text-sm">{p.description}</p>
          <div className="mt-3 text-sm">
            Amenities: {p.amenities?.join(", ")}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="mb-3 text-lg font-semibold">
            ${p.price_per_night} / night
          </div>
          <div className="mb-2 text-sm text-slate-500">Availability</div>
          <ul className="mb-4 list-disc pl-4 text-sm text-slate-700">
            {p.availabilities?.map((a) => (
              <li key={a.id}>
                {a.start_date} → {a.end_date}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <Input
              label="Start date"
              type="date"
              value={form.start_date}
              onChange={(e) =>
                setForm((f) => ({ ...f, start_date: e.target.value }))
              }
            />
            <Input
              label="End date"
              type="date"
              value={form.end_date}
              onChange={(e) =>
                setForm((f) => ({ ...f, end_date: e.target.value }))
              }
            />
          </div>
          <Button className="mt-3" variant="primary" onClick={submit}>
            Request booking
          </Button>
          {msg && <p className="mt-3 text-sm text-blue-700">{msg}</p>}
        </div>
      </div>
    </div>
  );
}
