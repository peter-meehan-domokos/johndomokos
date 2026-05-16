"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type NavbarProps = {
  items: NavItem[];
};

const HOME = { label: "Home", href: "/" };

export default function Navbar({ items }: NavbarProps) {
  const pathname = usePathname();
  const allItems = [HOME, ...items];
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Primary" className="w-full border-y border-zinc-300 bg-white/95">
      {/* Desktop nav */}
      <div className="hidden sm:block px-4 py-3">
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {allItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block text-[0.78rem] uppercase tracking-[0.18em] transition-colors hover:text-zinc-950 ${
                    isActive ? "text-zinc-950 font-semibold" : "text-zinc-500"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile nav */}
      <div className="block sm:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between px-4 py-3 text-zinc-700 hover:text-zinc-950"
          aria-label="Toggle navigation"
        >
          <span className="text-[0.78rem] uppercase tracking-[0.18em] font-medium">Menu</span>
          <svg
            className={`h-5 w-5 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>

        {isOpen && (
          <ul className="border-t border-zinc-300 bg-zinc-50 px-4 py-3 space-y-3">
            {allItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block text-[0.78rem] uppercase tracking-[0.18em] transition-colors hover:text-zinc-950 ${
                      isActive ? "text-zinc-950 font-semibold" : "text-zinc-500"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </nav>
  );
}
