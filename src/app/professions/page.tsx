import { getProfessionsData } from "@/lib/data";
import { NavHeader } from "../components/nav-header";
import { FireBackground } from "../components/fire-background";
import { ProfessionTable } from "../components/profession-table";
import { formatDate } from "@/lib/utils";
import { Briefcase } from "lucide-react";

export const metadata = {
  title: "Professions — Are We Cooked?",
  description: "AI displacement risk scores for 50+ professions, updated daily.",
};

export default async function ProfessionsPage() {
  const data = await getProfessionsData();

  return (
    <div className="relative min-h-screen">
      <FireBackground />
      <NavHeader />
      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12">
        <div className="py-4 text-center text-xs text-muted-foreground">
          Last updated: {formatDate(data.date)}
        </div>

        {/* Header */}
        <section className="py-6 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Briefcase className="h-6 w-6 text-orange-500" />
            <h1 className="text-2xl font-bold">Profession Risk Tracker</h1>
          </div>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground">
            {data.summary}
          </p>
        </section>

        <ProfessionTable professions={data.professions} />
      </main>
    </div>
  );
}
