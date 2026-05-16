import LayoutWrapper from "@/app/components/LayoutWrapper";
import Navbar from "@/app/components/Navbar";
import { navItems, trainingProjects } from "@/lib/siteData";

export default function TrainingPage() {
  return (
    <LayoutWrapper className="space-y-8">
      <header className="space-y-4 border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Professional Development</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950">Training</h1>
        {/* <p className="max-w-3xl text-zinc-700">
          Workshops and newsroom training designed for journalists, producers, and documentary teams.
        </p> */}
        <Navbar items={navItems} />
      </header>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_0.9fr]">
        <div className="border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
          <h2 className="mb-4 text-xl font-semibold tracking-tight">Training Projects</h2>
          <ul className="space-y-4">
            {trainingProjects.map((project) => (
              <li key={project.id} className="border-l-2 border-zinc-400 pl-4">
                <h3 className="text-base font-medium text-zinc-900">{project.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">{project.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="border border-zinc-300 bg-zinc-50 p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
          <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">Approach</h2>
          <p className="text-sm leading-7 text-zinc-700">
            Training combines field-tested reporting methods with editorial decision-making. Sessions can be delivered
            in person or remotely, tailored for newsroom teams, universities, and independent media organizations.
          </p>
        </aside>
      </section>
    </LayoutWrapper>
  );
}
