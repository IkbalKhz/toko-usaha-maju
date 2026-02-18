const Footer = () => (
  <footer className="border-t bg-secondary py-8 text-secondary-foreground">
    <div className="container mx-auto px-4 text-center">
      <p className="font-display text-xl">TOKO BANGUNAN USAHA MAJU</p>
      <p className="mt-1 text-sm text-secondary-foreground/60">
        © {new Date().getFullYear()} Usaha Maju. Semua hak dilindungi.
      </p>
    </div>
  </footer>
);

export default Footer;
