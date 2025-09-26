import { useEffect, useState } from "react";
import {
  createProperty,
  deleteProperty,
  listProperties,
} from "../api/propertyApi";

export default function ManageProperties() {
  const empty = {
    title: "",
    description: "",
    price_per_night: "",
    location: "",
    amenities: "wifi,ac",
    images: "https://picsum.photos/seed/apt/800/500",
  };
  const [form, setForm] = useState(empty);
  const [rows, setRows] = useState([]);

  const refresh = () =>
    listProperties().then((r) => setRows(r.data.data || r.data));
  useEffect(refresh, []);

  const save = async () => {
    const payload = {
      ...form,
      amenities: form.amenities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      images: form.images
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      price_per_night: Number(form.price_per_night),
    };
    await createProperty(payload);
    setForm(empty);
    refresh();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="card">
        <h2 className="font-semibold mb-3">Create Property</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "title",
            "description",
            "price_per_night",
            "location",
            "amenities",
            "images",
          ].map((k) => (
            <input
              key={k}
              className="input"
              placeholder={k}
              value={form[k]}
              onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))}
            />
          ))}
        </div>
        <button onClick={save} className="mt-3 btn-primary">
          Save
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {rows.map((r) => (
          <div key={r.id} className="card">
            <div className="font-semibold">{r.title}</div>
            <div className="text-sm text-gray-500">{r.location}</div>
            <button
              onClick={() => deleteProperty(r.id).then(refresh)}
              className="mt-2 btn-danger"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
