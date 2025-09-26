import { useEffect, useState } from "react";
import {
  listProperties,
  listAvail,
  addAvail,
  deleteAvail,
} from "../../api/propertyApi";
import { Card, CardHeader } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function Availability() {
  const [props, setProps] = useState([]);
  const [pid, setPid] = useState("");
  const [ranges, setRanges] = useState([]);
  const [form, setForm] = useState({ start_date: "", end_date: "" });

  useEffect(() => {
    listProperties().then((r) => setProps(r.data.data || r.data));
  }, []);
  useEffect(() => {
    if (pid) listAvail(pid).then((r) => setRanges(r.data));
    else setRanges([]);
  }, [pid]);

  const add = async () => {
    await addAvail(pid, form);
    setForm({ start_date: "", end_date: "" });
    const r = await listAvail(pid);
    setRanges(r.data);
  };
  const del = async (id) => {
    await deleteAvail(pid, id);
    const r = await listAvail(pid);
    setRanges(r.data);
  };

  return (
    <div className="section">
      <Card>
        <CardHeader title="Manage availability" />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="block">
            <span className="label">Property</span>
            <select
              className="input"
              value={pid}
              onChange={(e) => setPid(e.target.value)}
            >
              <option value="">-- choose --</option>
              {props.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </label>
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
          <div className="md:col-span-3">
            <Button variant="primary" onClick={add}>
              Add range
            </Button>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {ranges.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <span>
                {a.start_date} → {a.end_date}
              </span>
              <Button variant="danger" onClick={() => del(a.id)}>
                Delete
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
