type TextSectionDarkProps = {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
};

export default function TextSectionDark({ eyebrow, title, paragraphs }: TextSectionDarkProps) {
  return (
    <section className="border border-zinc-800 bg-zinc-950 p-6 text-zinc-100 shadow-[0_12px_28px_rgba(0,0,0,0.32)] sm:p-8">
      {eyebrow ? <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-400">{eyebrow}</p> : null}
      <h2 className="max-w-3xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-300 sm:text-base">
        {paragraphs.map((paragraph, index) => (
          <p key={`${paragraph.slice(0, 20)}-${index}`}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
