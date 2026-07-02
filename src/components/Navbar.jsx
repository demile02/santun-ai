import { Sparkles } from 'lucide-react';

const navItems = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Coba Sekarang', href: '#checker' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 font-bold tracking-tight text-slate-950">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-950 text-white shadow-soft">
            <Sparkles size={18} />
          </span>
          <span>SANTUN.AI</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-santun-blue">
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#checker"
          className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Mulai Cek
        </a>
      </nav>
    </header>
  );
}
