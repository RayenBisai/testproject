import { prisma } from "@/lib/prisma";
import { PageShell } from "@/app/ui/header";
import { brengTerug } from "@/app/actions/boeken";

export default async function Leningen() {
  const leningen = await prisma.lening.findMany({
    include: { boek: true, lener: true },
    orderBy: { geleendOp: "desc" },
  });

  return (
    <PageShell>
      <h2 className="mb-6 text-2xl font-bold">Leningen</h2>
      <div className="overflow-x-auto rounded-xl border border-white/15">
        <table className="w-full border-collapse bg-[#0f3050] text-sm">
          <thead>
            <tr className="text-left text-[#e5efff]">
              <th className="border-b border-white/15 p-3">Boek</th>
              <th className="border-b border-white/15 p-3">Lener</th>
              <th className="border-b border-white/15 p-3">Contact</th>
              <th className="border-b border-white/15 p-3">Geleend</th>
              <th className="border-b border-white/15 p-3">Status</th>
              <th className="border-b border-white/15 p-3">Actie</th>
            </tr>
          </thead>
          <tbody>
            {leningen.map((lening) => (
              <tr key={lening.id} className="text-[#bfdbfe]">
                <td className="border-b border-white/10 p-3">{lening.boek.titel}</td>
                <td className="border-b border-white/10 p-3">{lening.lener.naam} ({lening.lener.rol.toLowerCase()})</td>
                <td className="border-b border-white/10 p-3">{lening.lener.email ?? lening.lener.kaartnummer ?? "-"}</td>
                <td className="border-b border-white/10 p-3">{lening.geleendOp.toLocaleDateString("nl-NL")}</td>
                <td className="border-b border-white/10 p-3">{lening.teruggebrachtOp ? `Terug op ${lening.teruggebrachtOp.toLocaleDateString("nl-NL")}` : "Nog uitgeleend"}</td>
                <td className="border-b border-white/10 p-3">
                  {!lening.teruggebrachtOp && (
                    <form action={brengTerug.bind(null, lening.id)}>
                      <button type="submit" className="text-[#93c5fd] hover:text-white">Terugbrengen</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {leningen.length === 0 && <p className="mt-4 rounded-xl border border-white/15 bg-[#0f3050] p-4 text-sm text-[#bfd2f1]">Nog geen leningen geregistreerd.</p>}
    </PageShell>
  );
}
