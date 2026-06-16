import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageShell } from "@/app/ui/header";

export default async function BoekDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const boek = await prisma.boek.findUnique({
    where: { id },
    include: { leningen: { include: { lener: true }, orderBy: { geleendOp: "desc" } } },
  });

  if (!boek || !boek.actief) notFound();

  return (
    <PageShell>
      <Link href="/boeken" className="text-sm text-[#93c5fd] hover:text-white">← Terug naar boeken</Link>
      <article className="mt-4 rounded-xl border border-white/15 bg-[#0f3050] p-6 shadow-lg">
        <span className="text-xs text-zinc-400">Toegevoegd op {boek.createdAt.toLocaleDateString("nl-NL")}</span>
        <h2 className="mt-2 text-3xl font-bold">{boek.titel}</h2>
        <p className="mt-2 text-[#bfd2f1]">{boek.schrijver} · {boek.genre}</p>
        <p className="mt-4 text-sm">Status: {boek.beschikbaar ? "✅ Beschikbaar" : "⬜️ Uitgeleend"}</p>
        {boek.beschrijving && <p className="mt-4 max-w-3xl text-sm leading-6 text-[#e2ecff]">{boek.beschrijving}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/boeken/${boek.id}/bewerken`} className="rounded-lg bg-[#3b82f6] px-5 py-3 text-sm font-medium">Bewerken</Link>
          {boek.beschikbaar && <Link href={`/lening/nieuw?boekId=${boek.id}`} className="rounded-lg border border-white/20 px-5 py-3 text-sm font-medium">Uitlenen</Link>}
        </div>
      </article>

      <section className="mt-8">
        <h3 className="mb-3 text-xl font-semibold">Leengeschiedenis</h3>
        <div className="overflow-x-auto rounded-xl border border-white/15">
          <table className="w-full border-collapse bg-[#0f3050] text-sm">
            <thead>
              <tr className="text-left text-[#e5efff]">
                <th className="border-b border-white/15 p-3">Lener</th>
                <th className="border-b border-white/15 p-3">Geleend op</th>
                <th className="border-b border-white/15 p-3">Teruggebracht</th>
              </tr>
            </thead>
            <tbody>
              {boek.leningen.map((lening) => (
                <tr key={lening.id} className="text-[#bfdbfe]">
                  <td className="border-b border-white/10 p-3">{lening.lener.naam}</td>
                  <td className="border-b border-white/10 p-3">{lening.geleendOp.toLocaleDateString("nl-NL")}</td>
                  <td className="border-b border-white/10 p-3">{lening.teruggebrachtOp ? lening.teruggebrachtOp.toLocaleDateString("nl-NL") : "Nog uitgeleend"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageShell>
  );
}
