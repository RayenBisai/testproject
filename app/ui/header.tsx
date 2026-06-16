import Link from "next/link";

export function Header() {
  const links = [
    ["Home", "/"],
    ["Boeken", "/boeken"],
    ["Nieuwe lening", "/lening/nieuw"],
    ["Leningen", "/lening"],
    ["CSV", "/export/csv"],
    ["PDF", "/export/pdf"],
  ];

  return (
    <header className="flex flex-col gap-3 border-b border-white/20 pb-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#c7d7f2]">De Bibliotheek</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">Bibliotheek Brasserskade</h1>
      </div>

      <nav aria-label="Hoofdnavigatie">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] leading-none text-[#e5efff] sm:text-xs">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="transition-colors hover:text-[#c5d9ff]">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#092038] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-5 sm:px-8 lg:px-10">
        <Header />
        <div className="h-0.75 w-full bg-linear-to-r from-[#3b82f6] via-[#93c5fd] to-[#60a5fa]" />
        <div className="flex-1 py-7 lg:py-10">{children}</div>
      </div>
    </main>
  );
}
