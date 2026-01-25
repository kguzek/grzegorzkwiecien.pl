import { NavbarItem } from "./navbar-item";

export function Navbar() {
  return (
    <nav className="py-4">
      <ul className="flex items-center justify-center gap-4 sm:gap-20">
        <NavbarItem href="/" label="Home" />
        <NavbarItem href="/about" label="O mnie" />
        <NavbarItem href="/portfolio" label="Portfolio" />
        <NavbarItem href="/contact" label="Kontakt" />
      </ul>
    </nav>
  );
}
