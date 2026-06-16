"use client";

import { useActionState } from "react";
import { maakBoek, type FormState } from "@/app/actions/boeken";

export function BoekForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(maakBoek, undefined);

  return (
    <form action={action} className="space-y-4 rounded-xl border border-white/15 bg-[#0f3050] p-6 shadow-lg">
      {state?.error && <p className="rounded-lg bg-red-500/15 p-3 text-sm text-red-200">{state.error}</p>}

      <input name="titel" placeholder="Titel van het boek" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
      <input name="schrijver" placeholder="Schrijver" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
      <input name="genre" placeholder="Genre, bijvoorbeeld Fantasy" className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />
      <textarea name="beschrijving" placeholder="Korte beschrijving of notitie" className="min-h-28 w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white" />

      <button disabled={pending} type="submit" className="rounded-lg bg-[#3b82f6] px-5 py-3 font-medium text-white disabled:opacity-60">
        {pending ? "Bezig met opslaan..." : "Boek toevoegen"}
      </button>
    </form>
  );
}
