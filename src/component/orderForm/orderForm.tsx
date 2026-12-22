"use client";

import { useState } from "react";
import Image from "next/image";
import { buildOrderLink } from "@/src/component/lib/whatsapp";
import { formatPrice } from "@/src/data/catalogoconfig";
import type { Product } from "@/src/data/products";

type OrderProduct = Pick<Product, "name" | "price" | "image">;

const campo =
  "w-full rounded-lg border border-blue-500/30 bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-400";
const redondo = "h-9 w-9 rounded-full border border-blue-500/40 text-lg";
const enviar = "block w-full rounded-lg px-4 py-3 text-center text-sm font-bold text-white";

export default function OrderForm({ product }: { product: OrderProduct }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const total = product.price * quantity;
  const canSend = name.trim().length > 1;

  const href = buildOrderLink({
    customerName: name.trim(),
    items: [{ name: product.name, price: product.price, quantity }],
    notes: notes.trim(),
  });

  return (
    <div className="w-full max-w-sm space-y-4 rounded-2xl border border-blue-500/30 bg-[#0a1630] p-5">
      <div className="relative h-48 overflow-hidden rounded-xl">
        <Image src={product.image} alt={product.name} fill sizes="384px" className="object-cover" />
      </div>
      <h3 className="text-lg font-bold">{product.name}</h3>

      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" className={campo} />

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-300">Quantidade</span>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Diminuir quantidade" className={redondo}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            −
          </button>
          <span className="w-4 text-center font-semibold">{quantity}</span>
          <button type="button" aria-label="Aumentar quantidade" className={redondo}
            onClick={() => setQuantity((q) => q + 1)}>
            +
          </button>
        </div>
      </div>

      <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
        placeholder="Observações (ex: sem cebola)" rows={2} className={campo} />

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-300">Total</span>
        <span className="text-xl font-bold text-yellow-400">{formatPrice(total)}</span>
      </div>

      {canSend ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${enviar} bg-green-600`}>
          Enviar pedido no WhatsApp
        </a>
      ) : (
        <button type="button" disabled className={`${enviar} bg-gray-600 opacity-60`}>
          Digite seu nome para continuar
        </button>
      )}
    </div>
  );
}