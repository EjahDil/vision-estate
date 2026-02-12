const Footer = () => (
  <footer className="border-t border-border/70 bg-surface/80">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-semibold text-ink">Vision Estates</p>
        <p>Immersive real estate catalogue and verification.</p>
      </div>
      <div className="flex flex-wrap gap-6">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="/messages">Contact</a>
      </div>
      <p className="text-xs">© 2026 Vision Estates. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
