import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <article
      className={`rounded-xl border border-church-primary/10 bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </article>
  );
}
