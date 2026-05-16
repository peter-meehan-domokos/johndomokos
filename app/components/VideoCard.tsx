import Image from "next/image";

type VideoCardProps = {
  title: string;
  client: string;
  image: string;
};

export default function VideoCard({ title, client, image }: VideoCardProps) {
  return (
    <article className="group relative overflow-hidden border border-zinc-300 bg-zinc-200 shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
      <div className="relative aspect-video">
        <Image src={image} alt={title} fill className="object-cover grayscale" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-zinc-950/0 transition-colors duration-200 group-hover:bg-zinc-950/65" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-zinc-300/80 bg-white/95 p-4 transition-all duration-200 group-hover:border-zinc-100/50 group-hover:bg-zinc-900/90">
        <h3 className="text-base font-medium tracking-tight text-zinc-950 transition-colors duration-200 group-hover:text-zinc-100">
          {title}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-zinc-600 transition-colors duration-200 group-hover:text-zinc-300">
          {client}
        </p>
      </div>
    </article>
  );
}
