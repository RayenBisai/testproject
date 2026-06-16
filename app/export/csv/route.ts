import { prisma } from "@/lib/prisma";

function csvWaarde(waarde: string | number | null | undefined) {
  return `"${String(waarde ?? "").replaceAll('"', '""')}"`;
}

export async function GET() {
  const leningen = await prisma.lening.findMany({
    include: { boek: true, lener: true },
    orderBy: { geleendOp: "desc" },
  });

  const regels = [
    ["boek", "schrijver", "genre", "lener", "rol", "geleend_op", "teruggebracht_op"],
    ...leningen.map((lening) => [
      lening.boek.titel,
      lening.boek.schrijver,
      lening.boek.genre,
      lening.lener.naam,
      lening.lener.rol,
      lening.geleendOp.toISOString(),
      lening.teruggebrachtOp?.toISOString() ?? "",
    ]),
  ];

  const csv = regels.map((regel) => regel.map(csvWaarde).join(",")).join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="bibliotheek-export.csv"',
    },
  });
}
