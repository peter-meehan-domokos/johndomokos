import LayoutWrapper from "@/app/components/LayoutWrapper";
import Navbar from "@/app/components/Navbar";
import TextSectionDark from "@/app/components/TextSectionDark";
import { navItems } from "@/lib/siteData";

export default function AboutPage() {
  return (
    <LayoutWrapper className="space-y-8">
      <header className="space-y-4 border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Biography</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950">About Me</h1>
        {/* Placeholder intro text temporarily hidden to align nav */}
        <Navbar items={navItems} />
      </header>

      <TextSectionDark
        eyebrow="Profile"
        title="Award-winning video journalist and documentary storyteller"
        paragraphs={[
          "I am a freelance filmmaker and trainer, driven by purpose, passion and over 20 years experience. I bring empathy and curiosity together with high journalistic standards to create my own distinctive style.",
          "I specialize in impactful social affairs storytelling, with an ability to connect with people from all backgrounds, building trust and capture this on camera.",
          "I worked for 17 years at the Guardian, founding its video team, winning multiple awards and nominations -and created the pioneering Anywhere But Westminster series.",
          "My work is also driven by a deep commitment to collaboration, working closely with communities to empower them in their own storytelling. I have turned my approach to filmmaking into a training and co-production practice.",
          "Whether making films myself, or training and mentoring others, the skillset and goal is the same: working closely with people, creating a space of mutual trust, respect and creativity, in order to tell stories that are both authentic and powerful.",
        ]}
      />
    </LayoutWrapper>
  );
}
