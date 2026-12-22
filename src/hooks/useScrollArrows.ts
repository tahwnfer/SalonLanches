import { useCallback, useEffect, useRef, useState } from "react";

const TOLERANCE = 8; 

export function useScrollArrows<T extends HTMLElement>(step = 280) {
  const listRef = useRef<T>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > TOLERANCE);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - TOLERANCE);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollList = (direction: 1 | -1) => {
    listRef.current?.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return { listRef, canScrollLeft, canScrollRight, updateArrows, scrollList };
}