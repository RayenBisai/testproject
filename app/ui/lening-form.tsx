"use client";

import { useActionState } from "react";
import { registreerLening, type FormState } from "@/app/actions/boeken";

type BoekOptie = { id: string; titel: string; schrijver: string };

export function LeningForm({ boeken }: { boeken: BoekOptie[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(registreerLening, undefined);

  return (
    <form action={action} className="space-y-4 rounded-xl border border-white/15 bg-[#0f3050] p-6 shadow-lg">
      {state?.error && <p className="rounded-lg bg-red-500/15 p-3 text-sm text-red-200">{state.error}</p>}

      <select name="boekId" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white">
        <option value="">Kies een beschikbaar boek</option>
        {boeken.map((boek) => (
          <option key={boek.id} value={boek.id}>{boek.titel} — {boek.schrijver}</option>
        ))}
      </select>
      <input name="naam" placeholder="Naam lener" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
      <input name="kaartnummer" placeholder="Mondriaankaartnummer (optioneel)" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
      <input name="email" type="email" placeholder="E-mail voor herinnering (optioneel)" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
      <select name="rol" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white">
        <option value="STUDENT">Student</option>
        <option value="DOCENT">Docent</option>
      </select>
      <textarea name="opmerking" placeholder="Opmerking over staat van het boek (optioneel)" className="min-h-24 w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />

      <button disabled={pending} type="submit" className="rounded-lg bg-[#3b82f6] px-5 py-3 font-medium text-white disabled:opacity-60">
        {pending ? "Bezig met registreren..." : "Lening registreren"}
      </button>
    </form>
  );
}
