import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={`bg-white shadow-sm hover:shadow-md rounded-xl p-4 transition-all ${className}`}
    >
      {children}
    </div>
  );
}
