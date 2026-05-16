import LayoutWrapper from "@/app/components/LayoutWrapper";
import Navbar from "@/app/components/Navbar";
import { navItems } from "@/lib/siteData";

export default function WritingPage() {
  return (
    <LayoutWrapper className="space-y-8">
      <header className="space-y-4 border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Publications</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950">Writing</h1>
        <Navbar items={navItems} />
      </header>

      <section className="border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <p className="max-w-2xl text-base leading-relaxed text-zinc-700">
          Essays, reporting notes, and behind-the-scenes journalism writing are published on Substack.
        </p>
        <a
          href="https://substack.com/@johndomokos"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block border border-zinc-500 px-5 py-2 text-sm font-medium uppercase tracking-[0.16em] text-zinc-800 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
        >
          Visit Substack
        </a>
      </section>
    </LayoutWrapper>
  );
}
