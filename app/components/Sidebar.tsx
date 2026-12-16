import Link from "next/link";
import { profile } from "@/lib/portfolio";

const navigation = [
  { href: "#projects", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#studio", label: "Studio" },
];

export default function Sidebar() {
  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link href="/" className="brand" aria-label={profile.name + " — homepage"}>
          <span className="brand-mark" aria-hidden="true">WA<span>.</span></span>
          <span className="brand-name">Waleed Almogbel</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="button button-outline header-contact" href="#contact">Get in touch <span className="arrow-up-right" aria-hidden="true" /></a>
      </div>
    </header>
  );
}
