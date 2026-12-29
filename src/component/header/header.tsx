"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "../naverBar/naverBar";
import Hero from "@/src/component/hero/hero";
import Button from "@/src/component/ui/Button";
import { CONTACT } from "@/src/data/contact";
import { WHATSAPP_URL } from "@/src/component/lib/whatsapp";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      id="inicio"
      className="relative min-h-screen w-full overflow-hidden bg-[#050b1f] text-white"
    >
      <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-blue-900/40 blur-3xl" />

      <header className="relative z-20 w-auto border-b border-blue-500/20 bg-[#050b1f]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-6 py-5 md:translate-x-16 md:max-lg:gap-4 md:max-lg:px-8 md:max-lg:py-4">
          <Image
            src={CONTACT.logo}
            alt="Logo Shalon Lanches"
            width={100}
            height={100}
            className="ml-8 h-16 w-16 translate-x-2 translate-y-3 rounded-full object-cover px-6 py-4 shadow-lg shadow-blue-600/40 transition hover:bg-blue-600 md:h-full md:w-25 md:-translate-x-20"
          />

          <h1 className="hidden -translate-x-16 items-center justify-center whitespace-nowrap text-white md:flex md:-translate-x-22 md:text-2xl">
            Shalon <span className="font-semibold text-yellow-600">Lanches</span>
          </h1>

          <div className="flex">
            <Button
              href={WHATSAPP_URL}
              variant="whatsapp"
              icon="message"
              className="-translate-x-2 md:-translate-x-20"
            >
              Faça seu pedido
            </Button>
          </div>

          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      </header>

      <div
        className={`relative z-10 transition-[filter] duration-300 ease-in-out ${
          menuOpen ? "pointer-events-none blur-sm" : ""
        }`}
      >
        <Hero />
      </div>
    </div>
  );
}