import type { ReactNode } from "react";

type LayoutWrapperProps = {
  children: ReactNode;
  className?: string;
};

export default function LayoutWrapper({ children, className = "" }: LayoutWrapperProps) {
  return (
    <div className="w-full bg-zinc-100 text-zinc-900">
      <div className={`mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 ${className}`.trim()}>{children}</div>
    </div>
  );
}
