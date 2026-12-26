"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { products, Category } from "@/src/data/products";
import { catalogConfig } from "@/src/data/catalogoconfig";
import ProductCard from "@/src/component/catalog/ProductsCard";
import Button from "@/src/component/ui/Button";
import { useModal } from "@/src/hooks/useModal";

interface FullCatalogProps {
  onClose: () => void;
}

const tabs: Category[] = ["lanches", "bebidas", "adicionais"];

export default function FullCatalog({ onClose }: FullCatalogProps) {
  const [activeTab, setActiveTab] = useState<Category>("lanches");

  useModal(onClose);

  const section = catalogConfig.sections[activeTab];
  const items = products.filter((p) => p.category === activeTab);

  return (
    <div id="FullCatalog" className="fixed inset-0 z-50 overflow-y-auto bg-[#0a1a3a]">
      <div className="mx-auto w-full md:translate-x-30 translate-y-20 max-w-6xl px-3 pb-24 pt-8 sm:px-4">
        <button
          onClick={onClose}
          aria-label="Fechar catálogo"
          className="fixed right-4 top-4 z-[60] rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        >
          <X />
        </button>

        <header className="mb-6 text-center ">
          <h2 className="text-4xl font-bold text-yellow-500 md:text-6x md:-translate-y-2 ">
            {catalogConfig.catalog.title}
          </h2>
          <p className="mt-2 text-white md:-translate-y-1">{catalogConfig.catalog.subtitle}</p>
        </header>

        <nav
          aria-label="Categorias do cardápio"
          className="mb-8 flex items-center justify-center gap-3 sm:gap-6 translate-y-5 md:translate-y-4"
        >
          {tabs.map((tab) => (
            <Button
              key={tab}
              variant="tab"
              active={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            >
              {catalogConfig.sections[tab].title}
            </Button>
          ))}
        </nav>

        <div className="mb-6 text-center">
          <h3 className="text-3xl font-bold text-yellow-300 md:text-4xl  -translate-x-120  ">
            {section.title}
          </h3>
          <p className="text-gray-300 md:-translate-y-3">{section.description}</p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 mx-auto pb-24">
          {items.map((product) => (
            <li key={product.id} className="flex min-w-0 [&>article]:h-full [&>article]:w-full">
              <ProductCard product={product} variant="catalog" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}