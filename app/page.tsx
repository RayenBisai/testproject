import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageShell } from "@/app/ui/header";

export default async function Home() {
  const [boeken, aantalBoeken, recenteLeningen, openLeningen] = await Promise.all([
    prisma.boek.findMany({ where: { actief: true }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.boek.count({ where: { actief: true } }),
    prisma.lening.findMany({ include: { boek: true }, orderBy: { geleendOp: "desc" }, take: 5 }),
    prisma.lening.count({ where: { teruggebrachtOp: null } }),
  ]);

  return (
    <PageShell>
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-white/15 bg-[#0f3050] p-6 shadow-lg">
          <p className="text-sm uppercase tracking-[0.25em] text-[#93c5fd]">Uitleensysteem</p>
          <h2 className="mt-3 text-3xl font-bold">Boeken lenen zonder drempel</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#bfd2f1]">
            Dit systeem helpt studenten en docenten boeken te lenen en terug te brengen. De bibliotheek ziet welke boeken populair zijn, welke genres vaker nodig zijn en waar uitgeleende boeken zijn.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/boeken" className="rounded-lg bg-[#3b82f6] px-5 py-3 text-sm font-medium text-white">Bekijk boeken</Link>
            <Link href="/lening/nieuw" className="rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white">Registreer lening</Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <div className="rounded-xl border border-white/15 bg-[#0f3050] p-5">
            <p className="text-sm text-[#bfd2f1]">Boeken in collectie</p>
            <p className="mt-2 text-3xl font-bold">{aantalBoeken}</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#0f3050] p-5">
            <p className="text-sm text-[#bfd2f1]">Nu uitgeleend</p>
            <p className="mt-2 text-3xl font-bold">{openLeningen}</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#0f3050] p-5">
            <p className="text-sm text-[#bfd2f1]">Export</p>
            <p className="mt-2 text-sm text-[#e2ecff]">CSV en printbare PDF-pagina</p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Nieuw toegevoegd</h2>
            <Link href="/boeken/nieuw" className="text-sm text-[#93c5fd] hover:text-white">Boek toevoegen</Link>
          </div>
          <div className="space-y-3">
            {boeken.map((boek) => (
              <article key={boek.id} className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#0f3050] p-4">
                <div>
                  <span className="text-xs text-zinc-400">Toegevoegd op {boek.createdAt.toLocaleDateString("nl-NL")}</span>
                  <Link href={`/boeken/${boek.id}`} className="mt-1 block font-semibold hover:text-[#93c5fd]">{boek.titel}</Link>
                  <p className="text-sm text-[#bfd2f1]">{boek.schrijver} · {boek.genre}</p>
                </div>
                <span className={boek.beschikbaar ? "text-sm text-green-200" : "text-sm text-amber-200"}>{boek.beschikbaar ? "Beschikbaar" : "Uitgeleend"}</span>
              </article>
            ))}
            {boeken.length === 0 && <p className="rounded-xl border border-white/15 bg-[#0f3050] p-4 text-sm text-[#bfd2f1]">Nog geen boeken. Voeg het eerste boek toe.</p>}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">Recente leningen</h2>
          <div className="space-y-3">
            {recenteLeningen.map((lening) => (
              <article key={lening.id} className="rounded-xl border border-white/15 bg-[#0f3050] p-4">
                <p className="font-semibold">{lening.boek.titel}</p>
                <p className="text-sm text-[#bfd2f1]">Geleend op {lening.geleendOp.toLocaleDateString("nl-NL")}</p>
              </article>
            ))}
            {recenteLeningen.length === 0 && <p className="rounded-xl border border-white/15 bg-[#0f3050] p-4 text-sm text-[#bfd2f1]">Nog geen leningen geregistreerd.</p>}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
