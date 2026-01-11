import { NavbarItem } from "./navbar-item";

export function Navbar() {
  return (
    <nav className="py-2 ">
      <ul className="flex justify-center items-center gap-20">
        <NavbarItem href="/" label="O mnie" />
        <NavbarItem href="/" label="Portfolio" />
        <NavbarItem href="/" label="Kontakt" />
      </ul>
    </nav>
  );
}
