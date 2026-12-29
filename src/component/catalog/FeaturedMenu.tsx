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
    <div className="w-full">
      <section
        id="cardapio"
        className="relative min-h-[34rem] w-full bg-[#050d24] px-4 py-12 sm:py-6 md:min-h-[50rem] md:py-12"
      >
        <div className="mx-auto w-full max-w-6xl md:translate-y-40 lg:translate-x-30">
          <header className="mb-6 flex flex-col items-center justify-between gap-5 text-center sm:mb-8 sm:flex-row sm:items-end sm:text-left">
            <div className="flex flex-col items-center sm:items-start">
              <Badge className="flex h-6 w-40 translate-y-5 flex-col items-center rounded-full px-3 py-6 font-bold text-white md:-translate-y-10 md:translate-x-10 md:text-xs lg:translate-x-0">
                {badge}
              </Badge>
              <h2 className="mt-3 translate-y-6 text-xl font-bold text-white md:-translate-y-5 md:translate-x-10 md:text-4xl lg:translate-x-0">
                {title}{" "}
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
            >
              {buttonText}
            </Button>
          </header>

          <div className="relative translate-y-14">
            <ScrollArrow direction="left" onClick={() => scrollList(-1)} visible={canScrollLeft} />
            <ScrollArrow direction="right" onClick={() => scrollList(1)} visible={canScrollRight} />

            <ul
              ref={listRef}
              onScroll={updateArrows}
              className="-mx-4 flex snap-x snap-mandatory scroll-pl-4 items-stretch gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 py-4 touch-pan-x md:mx-0 md:scroll-pl-0 md:gap-4 md:px-0"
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
              <span className="flex h-8 w-55 items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-center text-sm font-bold text-black md:text-base">
                Ver cardápio completo
                <ArrowRight size={20} />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {isCatalogOpen && <FullCatalog onClose={() => setIsCatalogOpen(false)} />}
    </div>
  );
}