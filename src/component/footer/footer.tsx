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
    <footer className="relative border-t w-full md:h-40 border-blue-500/30 bg-[#050b1a] px-5 py-5 sm:px-8 md:py-8 md:flex md:justify-center items-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent " />

      <div className="mx-auto flex justify-center max-w-6xl items-center gap-8 text-center  md:text-left">
        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-4 translate-y-6 translate-x-6
         md:translate-x-30  ">
          <Image
            src={CONTACT.logo}
            alt={`Logo ${CONTACT.brandName}`}
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-blue-500/50 -translate-x-30 translate-y-3 md:-translate-x-50 md:-translate-y-4"
          />
          <div className="-translate-y-12  translate-x-3 md:-translate-x-50 md:-translate-y-4">
            <p className="font-semibold text-white">{CONTACT.brandName}</p>
            <p className="text-sm text-blue-100/70">{CONTACT.slogan}</p>
          </div>
        </div>

        <div className="flex justify-center translate-y-2 translate-x-7 md:-translate-x-1 ">
          <SocialLinks />
        </div>


      </div>
      <div className="mt-8 text-center text-xs text-blue-100/40 -translate-y-2
        md:translate-y-6 md:translate-x-20 ">
      <p className="">
        © {currentYear} {CONTACT.brandName}. Todos os direitos reservados.
         </p>
      <p className="">
        Programador | @ketlenwx@gmail.com
      </p>
          </div>
    </footer>
  );
}