import { ArrowDownRight, ArrowUpRight, FlaskConical } from "lucide-react";
import { formatMoney, formatPercent } from "@/lib/format";
import type { ScenarioComparison } from "@/lib/types";
import { useLanguage } from "./language-provider";

export function ScenarioPanel({ scenarios }: { scenarios: ScenarioComparison[] }) {
  const { locale, messages } = useLanguage();
  const scenarioLabels: Record<string, string> = {
    INCREASE_CUSTOMERS: messages.scenarios.increaseCustomers,
    INCREASE_PRICES: messages.scenarios.increasePrices,
    INCREASE_EXPENSES: messages.scenarios.increaseExpenses,
    HIRE_EMPLOYEE: messages.scenarios.hireEmployee,
  };
  return (
    <section id="scenarios" className="panel scroll-mt-24 overflow-hidden">
      <div className="flex items-start gap-3 border-b p-5"><span className="grid size-9 place-items-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"><FlaskConical size={18}/></span><div><h2 className="font-semibold">{messages.scenarios.title}</h2><p className="mt-0.5 text-sm text-muted">{messages.scenarios.subtitle}</p></div></div>
      <div className="divide-y">
        {scenarios.map((item) => {
          const positive = item.differencePercent >= 0;
          const Icon = positive ? ArrowUpRight : ArrowDownRight;
          return <article key={item.scenario} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
            <div><h3 className="text-sm font-medium">{scenarioLabels[item.scenario] ?? item.label}</h3><p className="mt-1 text-xs text-muted">{messages.scenarios.original} {formatMoney(item.original.annualProfit, locale)} → {messages.scenarios.updated} {formatMoney(item.new.annualProfit, locale)}</p></div>
            <div className="text-left sm:text-right"><p className="text-xs text-muted">{messages.scenarios.cashAfter}</p><p className="mt-0.5 text-sm font-semibold">{formatMoney(item.new.cashBalanceAfter12Months, locale)}</p></div>
            <span className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${positive ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"}`}><Icon size={13}/>{formatPercent(item.differencePercent, locale)}</span>
          </article>;
        })}
      </div>
    </section>
  );
}
