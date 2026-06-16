import { prisma } from "@/lib/prisma";
import { PageShell } from "@/app/ui/header";
import { LeningForm } from "@/app/ui/lening-form";

export default async function NieuweLeningPage() {
  const boeken = await prisma.boek.findMany({
    where: { actief: true, beschikbaar: true },
    orderBy: { titel: "asc" },
    select: { id: true, titel: true, schrijver: true },
  });

  return (
    <PageShell>
      <h2 className="mb-4 text-2xl font-bold">Nieuwe lening registreren</h2>
      <p className="mb-6 max-w-2xl text-sm text-[#bfd2f1]">Registreer student of docent laagdrempelig. E-mail is optioneel, maar handig als iemand aangesproken of herinnerd moet worden.</p>
      <LeningForm boeken={boeken} />
    </PageShell>
  );
}
