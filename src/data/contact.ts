export type SocialNetwork = "instagram" | "facebook";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

export const CONTACT = {
  brandName: "Shalon Lanches",
  slogan: "Sabor em cada mordida!",
  tagline: "Qualidade • Sabor • Satisfação",
  logo: "/logoShalon.jpeg",

  whatsappNumber: "556992942984",
  whatsappMessage: "Olá! Gostaria de fazer um pedido.",

  // TODO: preencher com os perfis oficiais
  instagramUrl: "https://www.instagram.com/shalo.nlanches/",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { network: "instagram", label: "Instagram", href: CONTACT.instagramUrl },
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1Hp1VCZwwu/" },
];