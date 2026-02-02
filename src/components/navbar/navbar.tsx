import { NavbarItem } from "./navbar-item";

export function Navbar() {
  return (
    <nav className="bg-background fixed top-0 right-0 left-0 z-10 py-4 shadow-sm">
      <ul className="flex items-center justify-center gap-4 sm:gap-20">
        <NavbarItem href="/#hero" label="Home" />
        <NavbarItem href="/#about" label="O mnie" />
        <NavbarItem href="/portfolio" label="Portfolio" />
        <NavbarItem href="/#contact" label="Kontakt" />
      </ul>
    </nav>
  );
}
