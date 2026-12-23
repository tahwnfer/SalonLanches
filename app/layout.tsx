import type { Metadata } from "next";
import "./globals.css";
import Header from "@/src/component/header/header";

export const metadata: Metadata = {
  title: "Shalon Lanches",
  description: "Tradição e sabor em cada lanche!",
  icons: {
    icon: "/logoShalon.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#050b1f] text-white antialiased">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );

  
}
