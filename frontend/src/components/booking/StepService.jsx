import { useEffect, useState } from "react";
import { servicesAPI } from "../../lib/api";
import { GoldButton } from "../ui/Button";

// ✏️ Same Cloudinary URLs as your Services section — reuse the same images
const SERVICE_IMAGES = {
  "Signature Cut":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346364/haircut_rmmy98.jpg",
  Balayage:
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346363/balyage_qjrfhz.jpg",
  "Keratin Treatment":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346364/keratin_sx9gzw.jpg",
  "Bridal Styling":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346360/bridal-hair_bfd6s8.jpg",
  "Full Colour":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346356/coloured-hair_utwdo4.jpg",
  "Protein Treatment":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346352/hair-treatment_ttj7aj.jpg",
  Blowout:
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346352/blowout_ew44sk.jpg",
  "Bob Cut":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346350/bobcut_lg7hpe.jpg",
};

const FALLBACK = [
  {
    id: "s1",
    name: "Signature Cut",
    category: "Cuts",
    price: 8000,
    duration: 45,
  },
  {
    id: "s2",
    name: "Balayage",
    category: "Coloring",
    price: 18000,
    duration: 180,
  },
  {
    id: "s3",
    name: "Keratin Treatment",
    category: "Treatments",
    price: 22000,
    duration: 120,
  },
  {
    id: "s4",
    name: "Bridal Styling",
    category: "Styling",
    price: 35000,
    duration: 150,
  },
  {
    id: "s5",
    name: "Full Colour",
    category: "Coloring",
    price: 15000,
    duration: 150,
  },
  {
    id: "s6",
    name: "Protein Treatment",
    category: "Treatments",
    price: 12000,
    duration: 90,
  },
  { id: "s7", name: "Blowout", category: "Styling", price: 5500, duration: 45 },
  { id: "s8", name: "Bob Cut", category: "Cuts", price: 10000, duration: 60 },
];

export default function StepService({ data, patch, next }) {
  const [services, setServices] = useState(FALLBACK);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    servicesAPI
      .getAll()
      .then(({ data: d }) => {
        if (d?.data?.length > 0) setServices(d.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h3 className="font-serif text-3xl text-ivory mb-2">Choose a Service</h3>
      <p className="text-muted text-sm mb-8">
        What are you coming in for today?
      </p>

      {/* Skeleton loaders */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="border border-gold/10 overflow-hidden">
              <div className="h-28 bg-dark-4 animate-pulse" />
              <div className="p-4 flex flex-col gap-2">
                <div className="h-4 bg-dark-4 animate-pulse w-2/3" />
                <div className="h-5 bg-dark-4 animate-pulse w-1/2" />
                <div className="h-3 bg-dark-4 animate-pulse w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Service cards */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {services.map((svc) => (
            <div
              key={svc.id}
              onClick={() => patch({ service: svc })}
              className={`border overflow-hidden cursor-pointer transition-all ${
                data.service?.id === svc.id
                  ? "border-gold bg-gold/8"
                  : "border-gold/15 hover:border-gold/40"
              }`}
            >
              {/* Service image */}
              <div className="h-28 relative overflow-hidden bg-dark-4">
                <img
                  src={
                    SERVICE_IMAGES[svc.name] ||
                    svc.imageUrl ||
                    "/images/services/placeholder.jpg"
                  }
                  alt={svc.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.style.background = "#252525";
                  }}
                />
              </div>

              {/* Text */}
              <div className="p-4">
                <div className="font-serif text-lg text-ivory mb-1">
                  {svc.name}
                </div>
                <div className="font-serif text-xl text-gold">
                  ₦{svc.price.toLocaleString()}
                </div>
                <div className="text-xs text-muted mt-1">
                  {svc.duration} min
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <GoldButton onClick={next} disabled={!data.service}>
          Continue →
        </GoldButton>
      </div>
    </div>
  );
}
