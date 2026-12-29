import { ArrowRight } from "lucide-react";
import { CONTACT } from "@/src/data/contact";
import { WHATSAPP_URL } from "@/src/component/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/src/component/contact/socialIcons";
import Button from "@/src/component/ui/Button";

export default function ContactSection() {
  return (
    <section
      id="contato"
      className="relative h-80 w-full scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#050b1a] via-[#02143a] to-[#050b1a] px-5 py-5 sm:px-2 md:items-center md:py-6"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-blue-700/40 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl translate-y-10 flex-col items-center gap-10 text-center md:-translate-x-10 md:translate-y-30 md:flex-row md:justify-between md:text-left lg:translate-x-40">
        <div className="max-w-md md:translate-x-22">
          <h2 className="text-3xl font-extrabold italic leading-tight text-white sm:text-4xl md:whitespace-nowrap">
            Peça agora e <span className="text-yellow-400">sinta a diferença!</span>
          </h2>
          <p className="mt-3 text-base text-blue-100/90 md:whitespace-nowrap">
            Escolha seu lanche favorito e faça seu pedido em poucos cliques. Rápido, fácil e
            com muito sabor.
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-5 md:w-auto">
          <Button href={WHATSAPP_URL} variant="card">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
              <WhatsAppIcon className="h-7 w-7" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm text-blue-100">Faça seu pedido pelo</span>
              <span className="block text-xl font-bold">WhatsApp</span>
            </span>
            <ArrowRight className="h-6 w-6 text-yellow-400 transition group-hover:translate-x-1" />
          </Button>

          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 text-sm text-orange-400/80 transition duration-300 hover:text-red-400 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.9)]"
          >
            <InstagramIcon className="h-5 w-5" />
            Acompanhe nosso Instagram
          </a>
        </div>
      </div>
    </section>
  );
}