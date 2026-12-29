import Image from "next/image";
import Button from "@/src/component/ui/Button";
import Badge from "@/src/component/ui/Badge";

const BURGER = "/haburger.png";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center  gap-8 px-5 py-10 sm:px-8 md:min-h-screen md:grid-cols-2 md:gap-10 md:py-12"
    >
      <div className="flex flex-col items-center translate-y-4 md:translate-x-20">
        <Badge className="inline-flex rounded-md md:w-32 md:h-6 px-3 py-4 text-center text-[11px] 
        translate-x-2 translate-y-2 font-semibold tracking-widest">
          Sabor artesanal
        </Badge>

        <h1 id="hero-title" className="mt-5 text-center uppercase translate-y-3 leading-[1.05] text-4xl sm:text-4xl md:text-5xl lg:text-7xl ">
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

        <p className="mt-6 max-w-[350px] text-center whitespace-normal leading-relaxed translate-y-4 md:translate-y-4 text-gray-200 sm:text-lg">
          Ingredientes selecionados, muito sabor e qualidade em cada mordida!
        </p>

        <div className="mt-8 flex w-[250px] flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap 
        translate-y-6 lg:translate-x-80 md:translate-y-6">
          <Button
            href="/#sobre"
            variant="outline"
            icon="star"
          >
            Conheça a Shalon
          </Button>

          <Button 
          href="/#cardapio"
           variant="solid"
            icon="cart" 
            iconRight="arrow">
            Ver Cardápio
          </Button>
        </div>
      </div>

      <div className="flex w-full justify-center z-0  translate-y-6 md:translate-x-4 lg:translate-x-30">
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