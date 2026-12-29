import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type NavLinkProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
  tabIndex?: number;
};

const STYLES = {
  desktop:
    "flex items-center gap-2 text-sm font-semibold text-white transition hover:text-yellow-500 transaition-transform duration-200 ease-in-out hover:scale-116",
  mobile:
    "flex items-center h-12 gap-5 rounded-xl px-4 py-4 text-white transition hover:bg-yellow-500/10 hover:text-yellow-400 translate-y-6",
};

export default function NavLink({
  href,
  label,
  icon: Icon,
  variant = "desktop",
  onClick,
  tabIndex,
}: NavLinkProps) {
  const isMobile = variant === "mobile";

  return (
    <Link href={href} onClick={onClick} tabIndex={tabIndex} className={STYLES[variant]}>
      <Icon size={isMobile ? 21 : 18} className={isMobile ? "text-yellow-400 items-center" : ""} />
      {isMobile ? <span className="font-semibold">{label}</span> : label}
    </Link>
  );
}