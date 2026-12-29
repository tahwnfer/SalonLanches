import Image from "next/image";
import { cacheLife } from "next/cache";
import { CONTACT } from "@/src/data/contact";
import SocialLinks from "@/src/component/contact/socialLikes";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="relative w-full items-center border-t border-blue-500/30 bg-[#050b1a] px-5 py-5 sm:px-8 md:flex md:h-40 md:justify-center md:py-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

      <div className="mx-auto flex max-w-6xl items-center justify-center gap-8 text-center md:text-left">
        <div className="flex translate-x-6 translate-y-6 flex-col items-center gap-3 md:translate-x-30 md:flex-row md:gap-4">
          <Image
            src={CONTACT.logo}
            alt={`Logo ${CONTACT.brandName}`}
            width={64}
            height={64}
            className="h-16 w-16 -translate-x-26 translate-y-3 rounded-full object-cover ring-2 ring-blue-500/50 md:-translate-x-50 md:-translate-y-4"
          />
          <div className="-translate-y-12 translate-x-6 md:-translate-x-50 md:-translate-y-4">
            <p className="font-semibold text-white">{CONTACT.brandName}</p>
            <p className="text-sm text-blue-100/70">{CONTACT.slogan}</p>
          </div>
        </div>

        <div className="flex translate-x-7 translate-y-2 justify-center md:-translate-x-1">
          <SocialLinks />
        </div>
      </div>

      <div className="mt-8 -translate-y-2 text-center text-xs text-blue-100/40 md:translate-x-20 md:translate-y-6">
        <p>
          © {currentYear} {CONTACT.brandName}. Todos os direitos reservados.
        </p>
        <p>Programador | @ketlenwx@gmail.com</p>
      </div>
    </footer>
  );
}