import LayoutWrapper from "@/app/components/LayoutWrapper";
import Navbar from "@/app/components/Navbar";
import { navItems } from "@/lib/siteData";

export default function ContactPage() {
  return (
    <LayoutWrapper className="space-y-8">
      <header className="space-y-4 border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Get in Touch</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950">Contact Me</h1>
        {/* Placeholder text temporarily hidden */}
        <Navbar items={navItems} />
      </header>

      <section className="border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <div className="max-w-2xl">
          <h2 className="mb-6 text-xl font-semibold tracking-tight text-zinc-950">Reach out</h2>
          <p className="mb-6 text-base leading-relaxed text-zinc-700">
            For inquiries about commissions, training, collaborations, or speaking engagements, please get in touch.
          </p>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-zinc-500">Email</p>
              <a
                href="mailto:john@johndomokos.com"
                className="text-lg text-zinc-800 transition-colors hover:text-zinc-950"
              >
                john@johndomokos.com
              </a>
            </div>
            <div>
              <p className="mb-1 text-xs uppercase tracking-[0.16em] text-zinc-500">Phone</p>
              <p>+44 7920 244 141</p>
            </div>
          </div>

          <p className="mt-8 text-sm text-zinc-600">I aim to respond to all inquiries within 48 hours.</p>
        </div>
      </section>
    </LayoutWrapper>
  );
}
