import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Gear", href: "/#gear" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <Link href="/" className="wordmark" aria-label="Flymac Studios home">
        <span className="wordmark-symbol" aria-hidden="true">F</span>
        <span>FLYMAC<br />STUDIOS</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
      </nav>
      <div className="header-tools">
        <a className="availability" href="#contact">PROJECT ENQUIRIES <span aria-hidden="true">↘</span></a>
        <ThemeToggle />
      </div>
    </header>
  );
}
