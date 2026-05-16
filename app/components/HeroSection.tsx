import Image from "next/image";

import Navbar from "@/app/components/Navbar";

type NavItem = {
  label: string;
  href: string;
};

type HeroSectionProps = {
  navItems: NavItem[];
};

export default function HeroSection({ navItems }: HeroSectionProps) {
  return (
    <section className="overflow-hidden border border-zinc-300 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      <div className="grid min-h-[420px] grid-cols-1 lg:grid-cols-[1.45fr_0.95fr]">
        <div className="relative flex min-h-[280px] flex-col justify-between border-b border-zinc-300 p-6 lg:border-b-0 lg:border-r lg:p-8">
          <Image
            src="/designs/homepage.png"
            alt="Street background placeholder"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/70 to-white/40" />
          <div className="relative z-10">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-zinc-600">Video Journalism</p>
            <h1 className="max-w-[16ch] text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl">
              JOHN DOMOKOS
            </h1>
          </div>
          <div className="relative z-10 mt-6">
            <Navbar items={navItems} />
          </div>
        </div>
        <div className="relative min-h-[280px]">
          <Image src="/designs/about.png" alt="Portrait placeholder" fill className="object-cover grayscale" />
          <div className="absolute inset-0 border-l border-zinc-300" />
        </div>
      </div>
    </section>
  );
}
