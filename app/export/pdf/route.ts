import { prisma } from "@/lib/prisma";

export async function GET() {
  const [boeken, leningen] = await Promise.all([
    prisma.boek.findMany({ where: { actief: true }, orderBy: { titel: "asc" } }),
    prisma.lening.findMany({ include: { boek: true, lener: true }, orderBy: { geleendOp: "desc" } }),
  ]);

  const perGenre = new Map<string, number>();
  for (const lening of leningen) perGenre.set(lening.boek.genre, (perGenre.get(lening.boek.genre) ?? 0) + 1);

  const html = `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8" />
  <title>Bibliotheek rapportage</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; color: #0b1a2e; }
    h1 { color: #092038; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { border: 1px solid #d4dbe8; padding: 8px; text-align: left; font-size: 12px; }
    th { background: #e8f0ff; }
    .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #d4dbe8; border-radius: 10px; padding: 14px; }
    @media print { button { display: none; } }
  </style>
</head>
<body>
  <button onclick="window.print()">Print / sla op als PDF</button>
  <h1>Bibliotheek Brasserskade — rapportage</h1>
  <p>Visuele export voor DOK OPEN en de schoolbibliotheek.</p>
  <div class="cards">
    <div class="card"><strong>${boeken.length}</strong><br/>boeken in collectie</div>
    <div class="card"><strong>${leningen.length}</strong><br/>totale leningen</div>
    <div class="card"><strong>${leningen.filter((l) => !l.teruggebrachtOp).length}</strong><br/>nog uitgeleend</div>
  </div>
  <h2>Populaire genres</h2>
  <table><thead><tr><th>Genre</th><th>Aantal leningen</th></tr></thead><tbody>
    ${Array.from(perGenre.entries()).sort((a,b)=>b[1]-a[1]).map(([genre, aantal]) => `<tr><td>${genre}</td><td>${aantal}</td></tr>`).join("")}
  </tbody></table>
  <h2>Collectie</h2>
  <table><thead><tr><th>Titel</th><th>Schrijver</th><th>Genre</th><th>Status</th></tr></thead><tbody>
    ${boeken.map((boek) => `<tr><td>${boek.titel}</td><td>${boek.schrijver}</td><td>${boek.genre}</td><td>${boek.beschikbaar ? "Beschikbaar" : "Uitgeleend"}</td></tr>`).join("")}
  </tbody></table>
</body>
</html>`;

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
