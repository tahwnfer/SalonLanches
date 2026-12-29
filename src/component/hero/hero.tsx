import Image from "next/image";
import Button from "@/src/component/ui/Button";
import Badge from "@/src/component/ui/Badge";

const BURGER = "/haburger.png";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 md:min-h-screen md:grid-cols-2 md:gap-10 md:py-12"
    >
      <div className="flex translate-y-4 flex-col items-center md:translate-x-20">
        <Badge className="inline-flex translate-x-2 translate-y-2 rounded-md px-3 py-4 text-center text-[11px] font-semibold tracking-widest md:h-6 md:w-32">
          Sabor artesanal
        </Badge>

        <h1
          id="hero-title"
          className="mt-5 translate-y-3 text-center text-3xl uppercase leading-[1.05] md:text-5xl lg:text-7xl"
        >
          Não é só um
          <br />
          <span className="bg-gradient-to-b from-white to-blue-400 bg-clip-text text-transparent">
            Hambúrguer.
          </span>
          <br />
          <span className="relative inline-block text-yellow-400">
            É uma experiência.
            <span className="absolute -bottom-1 left-0 h-1 w-full -rotate-1 rounded bg-yellow-400" />
          </span>
        </h1>

        <p className="mt-6 max-w-[350px] translate-y-4 whitespace-normal text-center leading-relaxed text-gray-200 sm:text-lg">
          Ingredientes selecionados, muito sabor e qualidade em cada mordida!
        </p>

        <div className="mt-8 flex w-[250px] translate-y-6 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:translate-x-80">
          <Button href="/#sobre" variant="outline" icon="star">
            Conheça a Shalon
          </Button>

          <Button href="/#cardapio" variant="solid" icon="cart" iconRight="arrow">
            Ver Cardápio
          </Button>
        </div>
      </div>

      <div className="z-0 flex w-full translate-y-6 justify-center md:translate-x-4 lg:translate-x-30">
        <div className="relative aspect-square w-full max-w-[31rem]">
          <div className="absolute inset-[8%] rounded-full border-2 border-yellow-400/70 shadow-[inset_0_0_28px_rgba(0,0,0,0.8),0_0_24px_rgba(234,179,8,0.3)]" />
          <Image
            src={BURGER}
            width={800}
            height={800}
            alt="Hambúrguer artesanal Shalon"
            className="relative z-10 h-full w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-in-out hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}