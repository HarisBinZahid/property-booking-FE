import { useEffect, useState } from "react";
import { listProperties } from "../api/propertyApi";
import { Link } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Home() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    min_price: "",
    max_price: "",
  });
  useEffect(() => {
    listProperties(filters).then((r) => setItems(r.data.data || r.data));
  }, [filters]);

  return (
    <div className="section">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Explore stays</h1>
          <p className="text-sm text-slate-600">
            Find a place and book your dates.
          </p>
        </div>
        <div className="hidden md:block" />
      </div>

      <div className="card mb-6">
        <div className="card-body grid grid-cols-1 gap-3 md:grid-cols-4">
          <Input
            label="Location"
            value={filters.location}
            onChange={(e) =>
              setFilters((f) => ({ ...f, location: e.target.value }))
            }
          />
          <Input
            label="Min price"
            value={filters.min_price}
            onChange={(e) =>
              setFilters((f) => ({ ...f, min_price: e.target.value }))
            }
          />
          <Input
            label="Max price"
            value={filters.max_price}
            onChange={(e) =>
              setFilters((f) => ({ ...f, max_price: e.target.value }))
            }
          />
          <div className="mt-6 md:mt-0">
            <Button
              variant="ghost"
              onClick={() =>
                setFilters({ location: "", min_price: "", max_price: "" })
              }
            >
              Reset
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <div key={p.id} className="card overflow-hidden">
            <img
              src={p.images?.[0]}
              alt={p.title}
              className="h-48 w-full object-cover"
            />
            <div className="card-body">
              <h3 className="card-title">{p.title}</h3>
              <p className="text-sm text-slate-600">{p.location}</p>
              <div className="mt-2 text-sm font-medium">
                ${p.price_per_night} / night
              </div>
              <Link
                to={`/properties/${p.id}`}
                className="mt-3 inline-flex text-sm text-blue-600 hover:underline"
              >
                View details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
