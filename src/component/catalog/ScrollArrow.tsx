import { ChevronLeft, ChevronRight } from "lucide-react";

interface ScrollArrowProps {
  direction: "left" | "right";
  onClick: () => void;
  visible: boolean;
}

export default function ScrollArrow({ direction, onClick, visible }: ScrollArrowProps) {
  const isLeft = direction === "left";

  return (
    <button
      onClick={onClick}
      aria-label={isLeft ? "Voltar" : "Avançar"}
      tabIndex={visible ? 0 : -1}
      className={`
        absolute top-1/2 z-10 -translate-y-1/2
        ${isLeft ? "left-1 md:-left-5" : "right-1 md:-right-5"}
        flex h-9 w-9 items-center justify-center rounded-full
        border border-white/20 bg-black/70 text-white shadow-lg backdrop-blur-sm
        transition hover:bg-blue-500 active:scale-95
        md:h-16 md:w-16
        ${visible ? "opacity-100" : "pointer-events-none opacity-0"}
      `}
    >
      {isLeft ? <ChevronLeft /> : <ChevronRight />}
    </button>
  );
}
