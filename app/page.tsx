import ContactBox from "@/app/components/ContactBox";
import FeaturedWorkGrid from "@/app/components/FeaturedWorkGrid";
import HeroSection from "@/app/components/HeroSection";
import LayoutWrapper from "@/app/components/LayoutWrapper";
import TextSectionDark from "@/app/components/TextSectionDark";
import { featuredProjects, navItems } from "@/lib/siteData";

export default function Home() {
  return (
    <LayoutWrapper className="space-y-10">
      <HeroSection navItems={navItems} />

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_0.9fr]">
        <article className="border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">Introduction</p>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-800">
            I am an award-winning video journalist producing documentary reporting grounded in field
            access, public-interest storytelling, and visual clarity.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            This portfolio highlights investigations, short films, and collaborative reporting projects across
            politics, environment, migration, and social justice.
          </p>
        </article>
        <ContactBox />
      </section>

      <TextSectionDark
        eyebrow="About"
        title="Reporting from the ground, with a focus on accountability and lived experience."
        paragraphs={[
          "I have worked across international newsrooms and independent investigations, directing and shooting video stories that connect policy to everyday life.",
          "My practice combines rigorous journalism with a documentary eye: attentive to context, character, and the ethical responsibilities of visual reporting.",
        ]}
      />

      <FeaturedWorkGrid projects={featuredProjects} />
    </LayoutWrapper>
  );
}
