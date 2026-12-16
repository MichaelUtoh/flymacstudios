import Link from "next/link";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/_slyPapi", icon: "instagram" },
  { label: "Tiktok", href: "https://tiktok.com/@_slypapi", icon: "tiktok" },
  { label: "Youtube", href: "https://www.youtube.com/@slyPapii", icon: "youtube" },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "instagram") {
    return (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-4.24-4.25V2h-3.56v13.67a2.9 2.9 0 0 1-2.9 2.75 2.9 2.9 0 0 1-2.9-2.9 2.9 2.9 0 0 1 2.9-2.9c.3 0 .59.05.87.14V9.13a6.6 6.6 0 0 0-.87-.06A6.46 6.46 0 0 0 2.43 15.5 6.46 6.46 0 0 0 8.89 22a6.46 6.46 0 0 0 6.46-6.46V8.6a8.3 8.3 0 0 0 4.86 1.57V6.7a4.8 4.8 0 0 1-.62-.01Z" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 7h-7V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2zm-9 9H7v-2h6v2zm4-4H7v-2h10v2zm0-4H7V6h10v2z" />
    </svg>
  );
}

export function HeroContent() {
  return (
    <section
      className="flex flex-col items-center justify-center px-6 py-12 md:px-12 md:py-16 text-center min-h-[60vh] md:min-h-full"
      aria-labelledby="hero-headline"
    >
      <div className="flex flex-col items-center gap-8 max-w-lg">
        <p className="font-serif text-charcoal dark:text-white/90 text-lg md:text-xl tracking-[0.2em] uppercase">
          Flymac Studios
        </p>
        <h1
          id="hero-headline"
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-charcoal dark:text-white leading-tight tracking-tight"
        >
          Live to Tell Stories
        </h1>
        <p className="text-soft-gray dark:text-white/70 text-base md:text-lg font-sans">
          Drone Pilot &amp; Videographer
        </p>
        <Link
          href="/collections"
          className="inline-block px-8 py-4 mt-2 text-sm font-medium tracking-widest uppercase text-white bg-charcoal dark:bg-white dark:text-dark-bg rounded-sm transition-all duration-300 hover:bg-charcoal/90 dark:hover:bg-white/90 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-charcoal dark:focus:ring-white focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-dark-bg min-h-[48px] flex items-center justify-center"
        >
          View Collections
        </Link>
        <nav
          className="flex items-center justify-center gap-8 mt-12 pt-8 border-t border-gray-200 dark:border-white/20"
          aria-label="Social media"
        >
          {socialLinks.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-soft-gray dark:text-white/70 transition-colors duration-300 hover:text-charcoal dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-charcoal dark:focus:ring-white focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-dark-bg rounded"
              aria-label={label}
            >
              <SocialIcon name={icon} />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
