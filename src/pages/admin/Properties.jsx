import { useEffect, useState } from "react";
import {
  listProperties,
  createProperty,
  deleteProperty,
} from "../../api/propertyApi";
import { Card, CardHeader } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";

export default function Properties() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price_per_night: "",
    location: "",
    amenities: "wifi,ac",
    images: "https://picsum.photos/seed/apt/800/500",
  });
  const refresh = () =>
    listProperties().then((r) => setRows(r.data.data || r.data));
  useEffect(() => {
    refresh();
  }, []);

  const save = async () => {
    const payload = {
      ...form,
      price_per_night: Number(form.price_per_night),
      amenities: form.amenities.split(",").map((s) => s.trim()),
      images: form.images.split(",").map((s) => s.trim()),
    };
    await createProperty(payload);
    setOpen(false);
    setForm({
      title: "",
      description: "",
      price_per_night: "",
      location: "",
      amenities: "wifi,ac",
      images: "https://picsum.photos/seed/apt/800/500",
    });
    refresh();
  };

  return (
    <div className="section">
      <Card>
        <CardHeader
          title="Properties"
          actions={
            <Button onClick={() => setOpen(true)} variant="primary">
              New
            </Button>
          }
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {rows.map((r) => (
            <div key={r.id} className="card overflow-hidden">
              <img src={r.images?.[0]} className="h-36 w-full object-cover" />
              <div className="card-body">
                <div className="font-medium">{r.title}</div>
                <div className="text-sm text-slate-600">{r.location}</div>
                <Button
                  className="mt-2"
                  variant="danger"
                  onClick={() => deleteProperty(r.id).then(refresh)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal
        open={open}
        title="Create property"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save}>
              Save
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input
            label="Title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
          <Input
            label="Location"
            value={form.location}
            onChange={(e) =>
              setForm((f) => ({ ...f, location: e.target.value }))
            }
          />
          <Input
            label="Price per night"
            value={form.price_per_night}
            onChange={(e) =>
              setForm((f) => ({ ...f, price_per_night: e.target.value }))
            }
          />
          <Input
            label="Images (comma URLs)"
            value={form.images}
            onChange={(e) => setForm((f) => ({ ...f, images: e.target.value }))}
          />
          <Input
            label="Amenities (comma)"
            value={form.amenities}
            onChange={(e) =>
              setForm((f) => ({ ...f, amenities: e.target.value }))
            }
          />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
          />
        </div>
      </Modal>
    </div>
  );
}
