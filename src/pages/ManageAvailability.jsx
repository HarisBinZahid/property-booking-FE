import { useEffect, useState } from "react";
import {
  listProperties,
  listAvail,
  addAvail,
  deleteAvail,
} from "../api/propertyApi";

export default function ManageAvailability() {
  const [props, setProps] = useState([]);
  const [selected, setSelected] = useState("");
  const [ranges, setRanges] = useState([]);
  const [form, setForm] = useState({ start_date: "", end_date: "" });

  useEffect(() => {
    listProperties().then((r) => setProps(r.data.data || r.data));
  }, []);
  useEffect(() => {
    if (selected) listAvail(selected).then((r) => setRanges(r.data));
    else setRanges([]);
  }, [selected]);

  const add = async () => {
    await addAvail(selected, form);
    setForm({ start_date: "", end_date: "" });
    const r = await listAvail(selected);
    setRanges(r.data);
  };
  const del = async (id) => {
    await deleteAvail(selected, id);
    const r = await listAvail(selected);
    setRanges(r.data);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="card">
        <h2 className="font-semibold mb-3">Select Property</h2>
        <select
          className="input"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">-- choose --</option>
          {props.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      {selected && (
        <div className="card">
          <h3 className="font-semibold mb-3">Add Availability</h3>
          <div className="grid md:grid-cols-3 gap-3">
            <input
              type="date"
              className="input"
              value={form.start_date}
              onChange={(e) =>
                setForm((f) => ({ ...f, start_date: e.target.value }))
              }
            />
            <input
              type="date"
              className="input"
              value={form.end_date}
              onChange={(e) =>
                setForm((f) => ({ ...f, end_date: e.target.value }))
              }
            />
            <button onClick={add} className="btn-primary">
              Add
            </button>
          </div>
        </div>
      )}

      {selected && (
        <div className="card">
          <h3 className="font-semibold mb-3">Existing Ranges</h3>
          <ul className="space-y-2">
            {ranges.map((a) => (
              <li key={a.id} className="flex items-center justify-between">
                <span>
                  {a.start_date} → {a.end_date}
                </span>
                <button onClick={() => del(a.id)} className="btn-danger">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
