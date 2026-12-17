const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/_slyPapi" },
  { label: "TikTok", href: "https://tiktok.com/@_slypapi" },
  { label: "YouTube", href: "https://www.youtube.com/@slyPapii" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} FLYMAC STUDIOS</span>
      <span className="footer-tagline">LIVE TO TELL STORIES</span>
      <nav aria-label="Social media">
        {socialLinks.map((social) => <a href={social.href} key={social.label} target="_blank" rel="noopener noreferrer">{social.label}</a>)}
      </nav>
      <a className="back-top" href="#top" aria-label="Back to top">↑</a>
    </footer>
  );
}
