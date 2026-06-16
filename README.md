# Bibliotheek Brasserskade

Next.js-project voor een laagdrempelig uitleensysteem voor de schoolbibliotheek.

## Wat zit erin?

- Boeken registreren met titel, schrijver en genre.
- Boeken zoeken en filteren.
- Dynamische detailpagina per boek: `/boeken/[id]`.
- Boeken toevoegen, bewerken en logisch verwijderen.
- Leningen registreren voor studenten en docenten.
- Boeken terugbrengen.
- CSV-export met leen-data.
- Printbare rapportagepagina via `/export/pdf`, die je als PDF kunt opslaan.

## Gebruikte lesstof

- Server components voor pagina's die data ophalen.
- Client components met `useActionState` voor formulieren met foutmeldingen en pending-knoppen.
- Server actions met `"use server"`.
- `FormData` en `formData.get(...)`.
- `revalidatePath(...)` na create/update/delete.
- `redirect(...)` na opslaan.
- Dynamische routes met `params: Promise<{ id: string }>` en `const { id } = await params`.
- `.bind(null, id)` om een id mee te geven aan update/delete/terugbrengen-actions.
- Prisma-modellen en relaties.

## Installatie

Maak eerst een `.env` bestand aan op basis van `.env.example`:

```bash
cp .env.example .env
```

Installeer packages:

```bash
npm install
```

Maak/generate de database:

```bash
npm run db:push
npm run db:generate
npm run db:seed
```

Start de app:

```bash
npm run dev
```

Open daarna `http://localhost:3000`.

## Belangrijk

Gebruik `npm install` en niet `npm ci`, omdat `package.json` is uitgebreid met Prisma-dependencies.
