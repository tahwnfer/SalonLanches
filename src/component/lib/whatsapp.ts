import { CONTACT } from "@/src/data/contact";

type OrderItem = { name: string; quantity?: number; price?: number };
type Order = { items: OrderItem[]; customerName?: string; notes?: string };

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppLink(CONTACT.whatsappMessage);

export function buildOrderLink({ items, customerName, notes }: Order) {
  const pedido = items
    .map((i) => ((i.quantity ?? 1) > 1 ? `${i.quantity}x ${i.name}` : i.name))
    .join(", ");

  const message = [
    "Olá!, Boa Noite",
    `Quero pedir: ${pedido}`,
    ...(notes ? [`Observações: ${notes}`] : []),
    `Meu nome é: ${customerName ?? ""}`,
  ].join("\n");

  return buildWhatsAppLink(message);
}