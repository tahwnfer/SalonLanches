import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";
import {
  ArrowRight,
  MessageCircle,
  ShoppingCart,
  Star,
  type LucideIcon,
} from "lucide-react";

export type ButtonIcon = "cart" | "message" | "star" | "arrow";

const ICONS: Record<ButtonIcon, LucideIcon> = {
  cart: ShoppingCart,
  message: MessageCircle,
  star: Star,
  arrow: ArrowRight,
};

const pill =
  "flex min-h-12 md:w-42 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition";

const VARIANTS = {
  whatsapp:
    "flex w-36 h-8 md:w-40 md:h-12 whitespace-nowrap justify-center items-center gap-2 rounded-full bg-blue-800 text-sm font-medium shadow-lg shadow-blue-600/40 transition hover:bg-blue-600 transaition-transform duration-500 ease-in-out hover:scale-110",

  outline:  `${pill} border border-yellow-400 text-white hover:bg-yellow-400/10 translate-y-3`,

  solid: `${pill} bg-blue-900 shadow-lg shadow-blue-700/40 hover:bg-blue-700 translate-y-3 `,

  more: "group flex shrink-0 h-12 w-42 text-center justify-center items-center gap-2 rounded-full border border-yellow-400/60 px-4 py-2 text-sm font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black translate-y-7 md:-translate-y-6 md:-translate-x-10 lg:translate-x-0",

  cart: "rounded-lg p-2 transition ",

  card: "group flex md:w-full md:h-12 items-center justify-center gap-4 rounded-2xl border border-blue-400/40 bg-white/10 px-6 py-4 text-white shadow-[0_0_30px_rgba(59,130,246,0.35)] backdrop-blur transition duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-[0_0_40px_rgba(59,130,246,0.7)] sm:w-auto sm:px-8 md:-translate-y-6 md:translate-x-2 lg:translate-y-0 lg:-translate-x-25",

  tab: "inline-flex h-10 min-w-28 items-center justify-center rounded-full border px-5 font-semibold transition",

  round: "h-8 w-8 rounded-full bg-blue-900",

  order:
    "block rounded-full bg-green-600 py-3 text-center text-sm font-semibold transition hover:bg-green-500",

  overlay:
    "absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/60 backdrop-blur-sm transition-opacity duration-300",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
const TAB_ON = "border-yellow-500 bg-yellow-500 text-black";
const TAB_OFF = "border-white/20 text-white hover:border-yellow-500 cursor-pointer";

const EXTERNAL = /^(https?:|mailto:|tel:)/;

type ButtonProps = Omit<HTMLAttributes<HTMLElement>, "className" | "children"> & {
  variant?: ButtonVariant;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  active?: boolean; 
  icon?: ButtonIcon;
  iconRight?: ButtonIcon; 
  iconSize?: number;
  iconClassName?: string;
  iconRightClassName?: string;
  className?: string; 
  children?: ReactNode;
};

export default function Button({
  variant = "solid",
  href,
  type = "button",
  disabled = false,
  active,
  icon,
  iconRight,
  iconSize = 18,
  iconClassName,
  iconRightClassName,
  className = "",
  children,
  ...rest 
}: ButtonProps) {
  const LeftIcon = icon ? ICONS[icon] : null;
  const RightIcon = iconRight ? ICONS[iconRight] : null;

  const classes = [
    VARIANTS[variant],
    variant === "tab" ? (active ? TAB_ON : TAB_OFF) : "",
    disabled ? "pointer-events-none opacity-50" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {LeftIcon && <LeftIcon size={iconSize} className={iconClassName} />}
      {children}
      {RightIcon && <RightIcon size={iconSize} className={iconRightClassName} />}
    </>
  );

  if (href !== undefined) {
    if (disabled) {
      return (
        <a aria-disabled="true" className={classes} {...rest}>
          {content}
        </a>
      );
    }
    if (EXTERNAL.test(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={active}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
}