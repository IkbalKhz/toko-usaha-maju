import { Truck, ShieldCheck, Clock, Users } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Material Berkualitas",
    desc: "Hanya menjual produk dari merek terpercaya dengan standar mutu tinggi.",
  },
  {
    icon: Truck,
    title: "Layanan Antar",
    desc: "Pengiriman cepat ke lokasi proyek Anda di seluruh wilayah kota.",
  },
  {
    icon: Clock,
    title: "Buka Setiap Hari",
    desc: "Buka Senin-Sabtu 08:00-22:00, Minggu 08:00-22:00.",
  },
  {
    icon: Users,
    title: "Berpengalaman",
    desc: "Dipercaya pelanggan untuk berbagai proyek konstruksi.",
  },
];

const AboutSection = () => {
  return (
    <section id="tentang" className="bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Tentang Kami</p>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">KENAPA MEMILIH KAMI?</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="rounded-lg bg-card p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-xl text-card-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
