import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section id="beranda" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Gudang material bangunan"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-secondary/80" />
      </div>

      <div className="container relative mx-auto px-4 py-24 md:py-36">
        <div className="max-w-2xl animate-fade-in-up">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Toko Material Bangunan
          </p>
          <h1 className="mb-6 font-display text-5xl leading-tight text-secondary-foreground md:text-7xl">
            BANGUN IMPIAN ANDA BERSAMA KAMI
          </h1>
          <p className="mb-8 max-w-lg text-lg text-secondary-foreground/80">
            Menyediakan berbagai material bangunan berkualitas dengan harga terjangkau. 
            Melayani proyek kecil hingga besar di seluruh wilayah majene.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#produk"
              className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-accent"
            >
              Lihat Katalog
            </a>
            <a
              href="#kontak"
              className="rounded-md border border-secondary-foreground/30 px-6 py-3 font-medium text-secondary-foreground transition-colors hover:bg-secondary-foreground/10"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
