import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageShell } from "@/app/ui/header";
import { verwijderBoek } from "@/app/actions/boeken";

export default async function Boeken({ searchParams }: { searchParams: Promise<{ q?: string; genre?: string }> }) {
  const { q = "", genre = "" } = await searchParams;
  const boeken = await prisma.boek.findMany({
    where: {
      actief: true,
      AND: [
        q ? { OR: [{ titel: { contains: q } }, { schrijver: { contains: q } }, { genre: { contains: q } }] } : {},
        genre ? { genre } : {},
      ],
    },
    orderBy: { createdAt: "desc" },
  });
  const genres = await prisma.boek.findMany({ where: { actief: true }, select: { genre: true }, distinct: ["genre"], orderBy: { genre: "asc" } });

  return (
    <PageShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Boeken</h2>
          <p className="mt-2 text-sm text-[#bfd2f1]">Registratie van titel, schrijver en genre. Klik op een boek voor de detailpagina.</p>
        </div>
        <Link href="/boeken/nieuw" className="rounded-lg bg-[#3b82f6] px-5 py-3 text-sm font-medium text-white">Nieuw boek</Link>
      </div>

      <form className="mb-6 grid gap-3 rounded-xl border border-white/15 bg-[#0f3050] p-4 sm:grid-cols-[1fr_220px_auto]">
        <input name="q" defaultValue={q} placeholder="Zoek op titel, schrijver of genre" className="rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
        <select name="genre" defaultValue={genre} className="rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white">
          <option value="">Alle genres</option>
          {genres.map((item) => <option key={item.genre} value={item.genre}>{item.genre}</option>)}
        </select>
        <button className="rounded-lg border border-white/20 px-5 py-3 text-sm font-medium">Filter</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {boeken.map((boek) => (
          <article key={boek.id} className="rounded-xl border border-white/15 bg-[#0f3050] p-5 shadow-lg">
            <span className="text-xs text-zinc-400">Toegevoegd op {boek.createdAt.toLocaleDateString("nl-NL")}</span>
            <Link href={`/boeken/${boek.id}`} className="mt-2 block text-lg font-semibold hover:text-[#93c5fd]">{boek.titel}</Link>
            <p className="text-sm text-[#bfd2f1]">{boek.schrijver}</p>
            <p className="mt-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs">{boek.genre}</p>
            <p className="mt-3 text-sm">Status: {boek.beschikbaar ? "✅ Beschikbaar" : "⬜️ Uitgeleend"}</p>
            <div className="mt-4 flex gap-3 text-sm">
              <Link href={`/boeken/${boek.id}/bewerken`} className="text-[#93c5fd] hover:text-white">Bewerken</Link>
              <form action={verwijderBoek.bind(null, boek.id)}>
                <button type="submit" className="text-red-200 hover:text-red-100">Verwijderen</button>
              </form>
            </div>
          </article>
        ))}
      </div>
      {boeken.length === 0 && <p className="rounded-xl border border-white/15 bg-[#0f3050] p-4 text-sm text-[#bfd2f1]">Geen boeken gevonden.</p>}
    </PageShell>
  );
}
