import { Activity, ShieldCheck } from "lucide-react";
import type { BusinessHealth } from "@/lib/types";
import { useLanguage } from "./language-provider";

const riskStyles = { LOW: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300", MEDIUM: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300", HIGH: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300" };

export function HealthScore({ health }: { health: BusinessHealth }) {
  const { messages } = useLanguage();
  const factors = [
    [messages.health.profitability, health.profitabilityScore, 35], [messages.health.cashFlow, health.cashFlowScore, 30],
    [messages.health.growth, health.growthScore, 20], [messages.health.resilience, health.resilienceScore, 15],
  ] as const;
  const riskLabel = { LOW: messages.health.low, MEDIUM: messages.health.medium, HIGH: messages.health.high }[health.riskLevel];
  return (
    <section className="panel p-5">
      <div className="flex items-center justify-between"><div><h2 className="font-semibold">{messages.health.title}</h2><p className="mt-1 text-sm text-muted">{messages.health.subtitle}</p></div><ShieldCheck className="text-brand" size={21}/></div>
      <div className="my-6 flex items-center gap-5">
        <div className="grid size-24 shrink-0 place-items-center rounded-full border-[7px] border-emerald-500/25"><div className="text-center"><strong className="text-3xl">{health.score}</strong><p className="text-[10px] uppercase tracking-widest text-muted">{messages.health.of} 100</p></div></div>
        <div><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${riskStyles[health.riskLevel]}`}>{riskLabel} {messages.health.risk}</span><p className="mt-3 text-sm leading-5 text-muted">{messages.health.description}</p></div>
      </div>
      <div className="space-y-3 border-t pt-4">
        {factors.map(([label, score, max]) => <div key={label}><div className="mb-1.5 flex justify-between text-xs"><span className="text-muted">{label}</span><span>{score}/{max}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-canvas"><div className="h-full rounded-full bg-emerald-600" style={{ width: `${(score/max)*100}%` }}/></div></div>)}
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-muted"><Activity size={13}/> {messages.health.basedOn}</p>
    </section>
  );
}
