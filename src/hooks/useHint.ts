import { useEffect, useRef, useState } from "react";

export function useHint(delay = 120) {
  const [isOpen, setIsOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  useEffect(() => clear, []);

  const show = () => {
    clear();
    setIsOpen(true);
  };

  const hide = () => {
    timer.current = setTimeout(() => setIsOpen(false), delay);
  };

  const close = () => {
    clear();
    setIsOpen(false);
  };

  return { isOpen, show, hide, close };
}