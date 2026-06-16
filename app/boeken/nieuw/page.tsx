import { PageShell } from "@/app/ui/header";
import { BoekForm } from "@/app/ui/boek-form";

export default function NieuwBoekPage() {
  return (
    <PageShell>
      <h2 className="mb-4 text-2xl font-bold">Boek toevoegen</h2>
      <BoekForm />
    </PageShell>
  );
}
