import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="kontak" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Hubungi Kami</p>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">INFORMASI KONTAK</h2>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="flex items-start gap-4 rounded-lg border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-display text-lg text-card-foreground">Alamat</h3>
              <p className="text-sm text-muted-foreground">
                Jl. Pangale<br />
                Kel. Baurung., Kec. Banggae Tim.,<br />
                Majene, Sulawesi Barat 91412
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-lg border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-display text-lg text-card-foreground">Telepon / WhatsApp</h3>
              <p className="text-sm text-muted-foreground">
                (085) 12676-5885<br />
                0851-2676-5885 (WhatsApp)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-lg border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-display text-lg text-card-foreground">Email</h3>
              <p className="text-sm text-muted-foreground">
                info@bangunanusahamaju@gmail.com<br />
                sales@bangunanusahamaju@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-lg border bg-card p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-display text-lg text-card-foreground">Jam Operasional</h3>
              <p className="text-sm text-muted-foreground">
                Senin - Sabtu: 08:00 - 22:00<br />
                Minggu: 08:00 - 22:00
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-lg border">
          <iframe
            title="Lokasi Usaha Maju"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13128.575475148726!2d118.982344!3d-3.5581712!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d94bf00024a4513%3A0xc8212e659b662ebf!2sTOKO%20BANGUNAN%20USAHA%20MAJU%20MAJENE!5e1!3m2!1sid!2sid!4v1771415120206!5m2!1sid!2sid"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
