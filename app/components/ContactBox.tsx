export default function ContactBox() {
  return (
    <aside className="border border-zinc-300 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.04)]">
      <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-600">Contact</h2>
      <ul className="space-y-3 text-sm text-zinc-800">
        <li>
          <p className="mb-1 text-xs uppercase tracking-[0.16em] text-zinc-500">Email</p>
          <a href="mailto:john@johndomokos.com" className="border-b border-transparent transition-colors hover:border-zinc-500">
            john@johndomokos.com
          </a>
        </li>
        <li>
          <p className="mb-1 text-xs uppercase tracking-[0.16em] text-zinc-500">Phone</p>
          <p>+44 7920 244 141</p>
        </li>
        {/*<li>
          <p className="mb-1 text-xs uppercase tracking-[0.16em] text-zinc-500">LinkedIn</p>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="border-b border-transparent transition-colors hover:border-zinc-500"
          >
            linkedin.com/in/johndomokos
          </a>
        </li>*/}
      </ul>
    </aside>
  );
}
