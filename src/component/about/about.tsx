import Image from "next/image";
import Badge from "@/src/component/ui/Badge";

export default function About() {
  return (
    <section
      id="sobre"
      className="w-full bg-[#050d24] px-4 pb-0 pt-10 sm:px-2 md:min-h-screen md:py-12"
    >
      <div className="mx-auto flex w-full flex-col gap-6 rounded-3xl border border-blue-500/40 bg-gradient-to-r from-[#07122b] via-[#0a1a3d] to-[#07122b] p-2 shadow-[0_0_30px_rgba(37,99,235,0.25)] sm:p-6 md:h-screen md:flex-row md:items-stretch md:gap-8 md:p-8">
        <div className="relative min-h-[40rem] w-full overflow-hidden rounded-2xl shadow-lg shadow-black/40 md:min-h-[32rem] md:flex-1">
          <Image
            src="/Banner.png"
            alt="Hambúrguer artesanal Shalon Lanches"
            fill
            sizes="(min-width: 768px) 65vw, 100vw"
            className="h-full w-full object-cover object-center"
          />

          <div className="relative flex min-h-[40rem] flex-col items-center justify-center bg-gradient-to-t from-[#07122b]/95 via-[#07122b]/80 to-[#07122b]/50 px-6 py-12 text-center sm:px-8 md:absolute md:inset-0 md:min-h-0 md:via-[#07122b]/65 md:to-[#07122b]/20 md:py-8">
            <Badge className="flex h-auto w-fit whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold tracking-wider sm:text-base md:h-5 md:w-32 md:px-4">
              Sobre nós
            </Badge>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl md:mt-4">
              Tradição e sabor
              <span className="block italic text-yellow-500">em cada lanche!</span>
            </h2>

            <p className="mx-auto mt-5 w-full max-w-[300px] translate-y-2 text-center leading-5 text-slate-200 md:mt-3 md:max-w-[750px] md:px-4 md:text-2xl md:leading-7">
              A Shalon Lanches nasceu em maio de 2020, em meio a um dos períodos mais difíceis que o mundo já enfrentou: a pandemia.
              O que começou como uma oportunidade de trabalho, em um momento de incertezas, tornou-se uma história de coragem, fé e perseverança. Aos 21 anos, sem imaginar o caminho que estava começando, coloquei esse sonho nas mãos de Deus e dei o primeiro passo.
              O que parecia ser apenas algo passageiro transformou-se em parte da minha história e, hoje, aos 28 anos, só tenho a agradecer a cada cliente que fez e continua fazendo parte dessa caminhada.
              A Shalon é feita de muito trabalho, fé e gratidão. Obrigada por fazer parte da nossa história! ❤️
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}