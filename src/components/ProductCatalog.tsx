import { useState } from "react";
import { Package, Layers, Hammer, Pipette, Paintbrush, Wrench } from "lucide-react";

const categories = [
  { id: "all", label: "Semua", icon: Package },
  { id: "semen", label: "Semen & Beton", icon: Layers },
  { id: "besi", label: "Besi & Baja", icon: Hammer },
  { id: "pipa", label: "Pipa & Sanitasi", icon: Pipette },
  { id: "cat", label: "Cat & Finishing", icon: Paintbrush },
  { id: "peralatan", label: "Peralatan", icon: Wrench },
];

const products = [
  { name: "Semen Tiga Roda 50kg", category: "semen", price: 72000, unit: "sak", popular: true },
  { name: "Semen Gresik 40kg", category: "semen", price: 58000, unit: "sak", popular: false },
  { name: "Batu Bata Merah", category: "semen", price: 900, unit: "buah", popular: false },
  { name: "Pasir Cor (1 truk)", category: "semen", price: 1500000, unit: "truk", popular: true },
  { name: "Besi Beton 10mm", category: "besi", price: 85000, unit: "batang", popular: true },
  { name: "Besi Beton 8mm", category: "besi", price: 55000, unit: "batang", popular: false },
  { name: "Kawat Bendrat 1kg", category: "besi", price: 22000, unit: "kg", popular: false },
  { name: "Baja Ringan C75", category: "besi", price: 95000, unit: "batang", popular: true },
  { name: "Pipa PVC 4\" AW", category: "pipa", price: 125000, unit: "batang", popular: true },
  { name: "Pipa PVC 3\" AW", category: "pipa", price: 85000, unit: "batang", popular: false },
  { name: "Kran Air Kuningan", category: "pipa", price: 45000, unit: "buah", popular: false },
  { name: "Closet Duduk Standard", category: "pipa", price: 850000, unit: "unit", popular: true },
  { name: "Cat Dulux 5kg", category: "cat", price: 285000, unit: "kaleng", popular: true },
  { name: "Cat Nippon 2.5L", category: "cat", price: 165000, unit: "kaleng", popular: false },
  { name: "Plamir Tembok 5kg", category: "cat", price: 65000, unit: "kaleng", popular: false },
  { name: "Roller Cat 9\"", category: "cat", price: 35000, unit: "buah", popular: false },
  { name: "Palu Kambing 1kg", category: "peralatan", price: 75000, unit: "buah", popular: false },
  { name: "Gergaji Besi", category: "peralatan", price: 55000, unit: "buah", popular: false },
  { name: "Meteran 5m Stanley", category: "peralatan", price: 85000, unit: "buah", popular: true },
  { name: "Waterpass Magnet", category: "peralatan", price: 120000, unit: "buah", popular: false },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);

const ProductCatalog = () => {
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section id="produk" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Katalog Produk</p>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">PRODUK UNGGULAN KAMI</h2>
          <p className="mt-3 text-muted-foreground">Material berkualitas dengan harga bersaing</p>
        </div>

        {/* Category filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <Icon className="h-4 w-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product, i) => (
            <div
              key={i}
              className="group relative rounded-lg border bg-card p-5 transition-shadow hover:shadow-lg"
            >
              {product.popular && (
                <span className="absolute right-3 top-3 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  Populer
                </span>
              )}
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-muted">
                <Package className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-medium text-card-foreground">{product.name}</h3>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Untuk pembelian dan informasi harga, silakan hubungi kami.
        </p>
      </div>
    </section>
  );
};

export default ProductCatalog;
