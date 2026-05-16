import LayoutWrapper from "@/app/components/LayoutWrapper";
import Navbar from "@/app/components/Navbar";
import VideoCard from "@/app/components/VideoCard";
import { films, navItems } from "@/lib/siteData";

export default function FilmsPage() {
  return (
    <LayoutWrapper className="space-y-8">
      <header className="space-y-4 border border-zinc-300 bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Portfolio</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950">Films</h1>
        {/* <p className="max-w-3xl text-zinc-700">
          A selection of documentary films and current affairs features produced for international broadcasters and
          editorial partners.
        </p> */}
        <Navbar items={navItems} />
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {films.map((film) => (
          <VideoCard key={film.id} title={film.title} client={film.client} image={film.image} />
        ))}
      </section>
    </LayoutWrapper>
  );
}
