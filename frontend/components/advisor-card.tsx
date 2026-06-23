import { BrainCircuit, CheckCircle2, Lightbulb, TriangleAlert } from "lucide-react";
import type { AdvisorResponse } from "@/lib/types";
import { useLanguage } from "./language-provider";

type AdvisorIcon = typeof TriangleAlert;

function AdviceList({ title, items, icon: Icon }: { title: string; items: string[]; icon: AdvisorIcon }) {
  return (
    <div className="rounded-xl border bg-canvas/40 p-4">
      <div className="mb-3 flex items-center gap-2">
        <Icon size={16} className="text-brand" />
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>
      <ul className="space-y-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AdvisorCard({ advisor, loading }: { advisor: AdvisorResponse | null; loading: boolean }) {
  const { messages } = useLanguage();

  if (loading) {
    return (
      <section className="panel p-5" aria-busy="true">
        <div className="flex items-start gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <BrainCircuit size={20} />
          </span>
          <div>
            <h2 className="font-semibold">{messages.advisor.title}</h2>
            <p className="mt-1 text-sm text-muted">{messages.advisor.loading}</p>
          </div>
        </div>
      </section>
    );
  }

  if (!advisor) return null;

  return (
    <section id="advisor" className="panel scroll-mt-24 overflow-hidden">
      <div className="flex items-start gap-3 border-b p-5">
        <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          <BrainCircuit size={20} />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{messages.advisor.eyebrow}</p>
          <h2 className="mt-1 font-semibold">{messages.advisor.title}</h2>
          <p className="mt-1 text-sm text-muted">{advisor.executiveSummary}</p>
        </div>
      </div>
      <div className="grid gap-4 p-5 lg:grid-cols-3">
        <AdviceList title={messages.advisor.risks} items={advisor.keyRisks} icon={TriangleAlert} />
        <AdviceList title={messages.advisor.opportunities} items={advisor.growthOpportunities} icon={Lightbulb} />
        <AdviceList title={messages.advisor.actions} items={advisor.recommendedActions} icon={CheckCircle2} />
      </div>
    </section>
  );
}
