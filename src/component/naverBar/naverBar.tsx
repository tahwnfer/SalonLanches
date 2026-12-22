"use client";

import { Menu, X } from "lucide-react";
import NavLink from "@/src/component/ui/NavLinks";
import { NAV_LINKS } from "@/src/data/navLinks";
import { CONTACT } from "@/src/data/contact";

type NavbarProps = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
};

export default function Navbar({ menuOpen, setMenuOpen }: NavbarProps) {
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative z-50 ml-auto justify-end ">
      <nav aria-label="Menu principal" className="relative z-50 flex items-center">
        <div className="hidden items-center gap-8 md:flex ">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.name} href={link.href} label={link.name} icon={link.icon} />
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto flex items-center justify-center p-2 text-blue-400 transition hover:bg-blue-500/20 md:hidden
           -translate-y-5"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {menuOpen && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={closeMenu}
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed right-0 top-0 z-40 h-dvh w-[75%] max-w-[320px]
        border-l border-blue-500/30 bg-[#0b152d] p-6 pt-24
        shadow-2xl shadow-blue-950/40
        transition-transform duration-300 ease-in-out
        md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="mb-8 border-b border-blue-500/20 pb-5 items-center w-16 h-16 ">
          <h2 className="text-xl text-white">
            Shalon<span className="text-yellow-600 font-semibold">Lanches</span>
          </h2>

          <p className="mt-1 text-sm text-gray-400 whitespace-nowrap">{CONTACT.slogan}</p>
        </div>

        <nav aria-label="Menu mobile" className="flex flex-col gap-8 translate-y-4 translate-x-5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              href={link.href}
              label={link.name}
              icon={link.icon}
              variant="mobile"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            />
          ))}
        </nav>

        <div className="absolute bottom-8 left-6 right-6 rounded-xl text-center border border-blue-500/20 bg-blue-500/10 p-4">
          <p className="text-sm font-semibold text-white">Bateu a fome?</p>
          <p className="mt-1 text-xs text-gray-400">Confira nosso cardápio!</p>
        </div>
      </aside>
    </div>
  );
}