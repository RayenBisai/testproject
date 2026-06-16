import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageShell } from "@/app/ui/header";
import { updateBoek } from "@/app/actions/boeken";

export default async function BewerkBoekPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const boek = await prisma.boek.findUnique({ where: { id } });
  if (!boek || !boek.actief) notFound();

  return (
    <PageShell>
      <Link href={`/boeken/${boek.id}`} className="text-sm text-[#93c5fd] hover:text-white">← Terug naar detailpagina</Link>
      <h2 className="mt-4 text-2xl font-bold">Boek bewerken</h2>
      <form action={updateBoek.bind(null, boek.id)} className="mt-4 space-y-4 rounded-xl border border-white/15 bg-[#0f3050] p-6 shadow-lg">
        <input name="titel" defaultValue={boek.titel} required className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
        <input name="schrijver" defaultValue={boek.schrijver} required className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
        <input name="genre" defaultValue={boek.genre} required className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
        <textarea name="beschrijving" defaultValue={boek.beschrijving ?? ""} className="min-h-28 w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
        <label className="flex items-center gap-2 text-sm text-[#e2ecff]">
          <input type="checkbox" name="beschikbaar" defaultChecked={boek.beschikbaar} />
          Boek is beschikbaar
        </label>
        <button type="submit" className="rounded-lg bg-[#3b82f6] px-5 py-3 font-medium text-white">Opslaan</button>
      </form>
    </PageShell>
  );
}
