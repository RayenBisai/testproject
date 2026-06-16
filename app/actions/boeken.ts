"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { Rol } from "@prisma/client";

export type FormState = { error?: string } | undefined;

function tekst(formData: FormData, naam: string) {
  return ((formData.get(naam) as string) ?? "").trim();
}

export async function maakBoek(_vorigeState: FormState, formData: FormData): Promise<FormState> {
  const titel = tekst(formData, "titel");
  const schrijver = tekst(formData, "schrijver");
  const genre = tekst(formData, "genre");
  const beschrijving = tekst(formData, "beschrijving");

  if (!titel || !schrijver || !genre) {
    return { error: "Titel, schrijver en genre zijn verplicht." };
  }

  await prisma.boek.create({
    data: { titel, schrijver, genre, beschrijving: beschrijving || null },
  });

  revalidatePath("/");
  revalidatePath("/boeken");
  redirect("/boeken");
}

export async function updateBoek(id: string, formData: FormData) {
  const titel = tekst(formData, "titel");
  const schrijver = tekst(formData, "schrijver");
  const genre = tekst(formData, "genre");
  const beschrijving = tekst(formData, "beschrijving");
  const beschikbaar = formData.get("beschikbaar") === "on";

  if (!titel || !schrijver || !genre) return;

  await prisma.boek.update({
    where: { id },
    data: { titel, schrijver, genre, beschrijving: beschrijving || null, beschikbaar },
  });

  revalidatePath("/");
  revalidatePath("/boeken");
  revalidatePath(`/boeken/${id}`);
  redirect(`/boeken/${id}`);
}

export async function verwijderBoek(id: string) {
  await prisma.boek.update({
    where: { id },
    data: { actief: false, beschikbaar: false },
  });

  revalidatePath("/");
  revalidatePath("/boeken");
}

export async function registreerLening(_vorigeState: FormState, formData: FormData): Promise<FormState> {
  const boekId = tekst(formData, "boekId");
  const naam = tekst(formData, "naam");
  const email = tekst(formData, "email");
  const kaartnummer = tekst(formData, "kaartnummer");
  const rol = (tekst(formData, "rol") || "STUDENT") as Rol;
  const opmerking = tekst(formData, "opmerking");

  if (!boekId || !naam) {
    return { error: "Kies een boek en vul de naam van de lener in." };
  }

  const boek = await prisma.boek.findUnique({ where: { id: boekId } });
  if (!boek || !boek.actief) return { error: "Dit boek bestaat niet meer." };
  if (!boek.beschikbaar) return { error: "Dit boek is al uitgeleend." };

  let lener = kaartnummer
    ? await prisma.lener.findUnique({ where: { kaartnummer } })
    : email
      ? await prisma.lener.findFirst({ where: { email } })
      : null;

  if (!lener) {
    lener = await prisma.lener.create({
      data: { naam, email: email || null, kaartnummer: kaartnummer || null, rol },
    });
  }

  await prisma.lening.create({
    data: { boekId, lenerId: lener.id, opmerking: opmerking || null },
  });

  await prisma.boek.update({ where: { id: boekId }, data: { beschikbaar: false } });

  revalidatePath("/");
  revalidatePath("/boeken");
  revalidatePath("/lening");
  redirect("/lening");
}

export async function brengTerug(leningId: string) {
  const lening = await prisma.lening.findUnique({ where: { id: leningId } });
  if (!lening || lening.teruggebrachtOp) return;

  await prisma.lening.update({
    where: { id: leningId },
    data: { teruggebrachtOp: new Date() },
  });
  await prisma.boek.update({ where: { id: lening.boekId }, data: { beschikbaar: true } });

  revalidatePath("/");
  revalidatePath("/boeken");
  revalidatePath("/lening");
}
