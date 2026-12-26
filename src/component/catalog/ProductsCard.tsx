import Image from "next/image";
import Button from "@/src/component/ui/Button";
import { Product } from "@/src/data/products";
import { formatPrice } from "@/src/data/catalogoconfig";
import { buildOrderLink } from "@/src/component/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  variant?: "featured" | "catalog";
}

export default function ProductCard({ product, variant = "featured" }: ProductCardProps) {
  const whatsappLink = buildOrderLink({ items: [{ name: product.name }] });
  const styles = {
    featured: {
      card: "bg-[#0a1a3a]/80 border-blue-700",
      price: "text-yellow-400",
      button: " hover:text-yellow-400 text-white ",
    },
    catalog: {
      card: "bg-blue-600/30 border-white/10",
      price: "text-white",
      button: "text-yellow-300 hover:text-yellow-400 text-black",
    },
  }[variant];
  const cardSize =
    variant === "catalog" ? "h-[21rem] w-full md:h-96" : "h-64 w-43 md:w-64";
  const imageSize =
    variant === "catalog" ? "h-36 sm:h-40 md:h-48" : "h-50";

  return (
    <article
      className={`flex ${cardSize} shrink-0 snap-start flex-col overflow-hidden rounded-2xl border ${styles.card}`}
    >
      <Image
        width={300}
        height={100}
        src={product.image}
        alt={product.name}
        className={`${imageSize} w-full object-cover`}
        loading="lazy"
      />

      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-3 sm:p-4">
        <h3 className="text-base font-bold text-white text-center">{product.name}</h3>
        <p className="line-clamp-3  text-gray-300 text-center">{product.description}</p>

        <div className="mt-auto flex items-center justify-center gap-3 pt-3 sm:gap-8 ">
          <span className={`text-sm font-bold text-center whitespace-normal uppercase ${styles.price}`}>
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