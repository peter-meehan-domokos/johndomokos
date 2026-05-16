import Image from "next/image";

type ProjectCardProps = {
  title: string;
  description: string;
  category: string;
  image: string;
};

export default function ProjectCard({ title, description, category, image }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden border border-zinc-300 bg-zinc-100 shadow-[0_10px_20px_rgba(0,0,0,0.05)]">
      <div className="relative aspect-[4/3]">
        <Image src={image} alt={title} fill className="object-cover grayscale" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/92 via-zinc-950/55 to-zinc-900/10 opacity-90 transition-opacity duration-200 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-zinc-100">
        <p className="mb-2 text-[0.7rem] uppercase tracking-[0.2em] text-zinc-300">{category}</p>
        <h3 className="text-lg font-semibold leading-tight">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-200">{description}</p>
      </div>
    </article>
  );
}
