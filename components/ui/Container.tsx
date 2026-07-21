import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Consistent max-width + horizontal padding wrapper used by every section. */
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-container px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
