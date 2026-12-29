import Image from "next/image";
import Button from "@/src/component/ui/Button";
import { Product } from "@/src/data/products";
import { formatPrice } from "@/src/data/catalogoconfig";
import { buildOrderLink } from "@/src/component/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  variant?: "featured" | "catalog";
}

const VARIANTS = {
  featured: {
    card: "h-64 w-43 border-blue-700 bg-[#0a1a3a]/80 md:w-64",
    image: "h-50",
    price: "text-yellow-400",
    button: "text-white hover:text-yellow-400",
  },
  catalog: {
    card: "h-[21rem] w-full border-white/10 bg-blue-600/30 md:h-96",
    image: "h-36 sm:h-40 md:h-48",
    price: "text-white",
    button: "text-yellow-300 hover:text-yellow-400",
  },
};

export default function ProductCard({ product, variant = "featured" }: ProductCardProps) {
  const whatsappLink = buildOrderLink({ items: [{ name: product.name }] });
  const styles = VARIANTS[variant];

  return (
    <article
      className={`flex shrink-0 snap-start flex-col overflow-hidden rounded-2xl border ${styles.card}`}
    >
      <Image
        width={300}
        height={100}
        src={product.image}
        alt={product.name}
        className={`w-full object-cover ${styles.image}`}
        loading="lazy"
      />

      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-3 sm:p-4">
        <h3 className="text-center text-base font-bold text-white">{product.name}</h3>
        <p className="line-clamp-3 text-center text-gray-300">{product.description}</p>

        <div className="mt-auto flex items-center justify-center gap-3 pt-3 sm:gap-8">
          <span className={`whitespace-normal text-center text-sm font-bold uppercase ${styles.price}`}>
            {formatPrice(product.price)}
          </span>

          <Button
            href={whatsappLink}
            variant="cart"
            icon="cart"
            iconClassName="md:h-8 md:w-8"
            aria-label={`Pedir ${product.name}`}
            className={styles.button}
          />
        </div>
      </div>
    </article>
  );
}