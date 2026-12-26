"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { products } from "@/src/data/products";
import { catalogConfig } from "@/src/data/catalogoconfig";
import ProductCard from "@/src/component/catalog/ProductsCard";
import FullCatalog from "@/src/component/catalog/FullcCatalog";
import ScrollArrow from "@/src/component/catalog/ScrollArrow";
import Button from "@/src/component/ui/Button";
import Badge from "@/src/component/ui/Badge";
import { useScrollArrows } from "@/src/hooks/useScrollArrows";
import { useHint } from "@/src/hooks/useHint";

export default function FeaturedMenu() {
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);

  const { listRef, canScrollLeft, canScrollRight, updateArrows, scrollList } =
    useScrollArrows<HTMLUListElement>(280);

  const hint = useHint();

  const openCatalog = () => {
    hint.close();
    setIsCatalogOpen(true);
  };

  const featured = products
    .filter((p) => p.category === "lanches" && p.maisPedido)
    .slice(0, catalogConfig.featuredLimit);

  const { badge, title, highlight, buttonText } = catalogConfig.home;

  return (
    <section id="cardapio" className="bg-[#050d24] px-4 py-5 translate-y-9 md:translate-y-8 md:py-16 
    h-auto w-full">
      <div className="mx-auto w-full h-screen max-w-6xl  md:translate-y-30 md:translate-x-35 lg:translate-y-42">
        <header className="mb-5 flex items-end justify-between gap-2 md:mb-8">
          <div className="whitespace-pre translate-y-40 md:-translate-y-16">
            <Badge className="flex flex-col rounded-full h-6 w-40 px-3 py-6 translate-x-40 -translate-y-10 md:translate-x-40 md:translate-y-1 font-bold text-white md:text-xs">
              {badge}
            </Badge>
            <h2 className="mt-3 text-xl font-bold translate-x-25 -translate-y-6 md:translate-y-4 md:translate-x-40 text-white md:text-4xl">
              {title}{"  "}
              <span className="font-serif italic text-yellow-400">{highlight}</span>
            </h2>
          </div>

          <Button
            variant="more"
            iconRight="arrow"
            iconRightClassName="transition-transform group-hover:translate-x-1"
            onClick={openCatalog}
            onMouseEnter={hint.show}
            onMouseLeave={hint.hide}
            onFocus={hint.show}
            onBlur={hint.hide}
            onTouchStart={hint.show}
            onTouchEnd={hint.hide}
            className="translate-y-60 -translate-x-40 md:-translate-x-22 md:-translate-y-12"
          >
            {buttonText}
          </Button>
        </header>
        <div className="relative translate-y-70 md:translate-y-2">
          <ScrollArrow direction="left" onClick={() => scrollList(-1)} visible={canScrollLeft} />
          <ScrollArrow direction="right" onClick={() => scrollList(1)} visible={canScrollRight} />

          <ul
            ref={listRef}
            onScroll={updateArrows}
            className=" -mx-4 flex snap-x snap-mandatory scroll-pl-4 items-stretch gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 py-4 touch-pan-x md:mx-0 md:scroll-pl-0 md:gap-4 md:px-0"
          >
            {featured.map((product) => (
              <li
                key={product.id}
                className="flex w-48 shrink-0 snap-start sm:w-60 md:w-72 [&>article]:h-full [&>article]:w-full"
              >
                <ProductCard product={product} variant="featured" />
              </li>
            ))}
          </ul>

          <Button
            variant="overlay"
            onClick={openCatalog}
            onMouseEnter={hint.show}
            onMouseLeave={hint.hide}
            aria-hidden={!hint.isOpen}
            tabIndex={hint.isOpen ? 0 : -1}
            className={hint.isOpen ? "opacity-100" : "pointer-events-none opacity-0"}
          >
            <span className="flex items-center h-8 w-55 gap-2 text-center justify-center rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-black md:text-base">
              Ver cardápio completo
              <ArrowRight size={20} />
            </span>
          </Button>
        </div>
      </div>
      {isCatalogOpen && <FullCatalog onClose={() => setIsCatalogOpen(false)} />}
    </section>
  );
}