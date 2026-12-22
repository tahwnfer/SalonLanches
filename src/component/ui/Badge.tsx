import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string; 
};

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span className={`items-center justify-center bg-yellow-700 uppercase ${className}`}>
      {children}
    </span>
  );
}