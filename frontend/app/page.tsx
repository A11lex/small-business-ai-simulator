"use client";

import { Banknote, CalendarCheck, Landmark, TrendingUp, WalletCards } from "lucide-react";
import { useState } from "react";
import { AdvisorCard } from "@/components/advisor-card";
import { AppShell } from "@/components/app-shell";
import { BusinessForm } from "@/components/business-form";
import { ForecastCharts } from "@/components/forecast-charts";
import { HealthScore } from "@/components/health-score";
import { useLanguage } from "@/components/language-provider";
import { MetricCard } from "@/components/metric-card";
import { ScenarioPanel } from "@/components/scenario-panel";
import { createAdvisorReport, createSimulation } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import type { AdvisorResponse, SimulationInput, SimulationResponse } from "@/lib/types";

const defaultInput: SimulationInput = { businessName: "Northstar Studio", initialCapital: 100000, monthlyRevenue: 50000, monthlyFixedExpenses: 20000, monthlyVariableExpenses: 10000, monthlyGrowthRate: 5 };

function StepGuide({ locale }: { locale: "en" | "th" }) {
  const steps = locale === "th"
    ? ["เลือกข้อมูลตัวอย่างหรือกรอกสมมติฐาน", "กดจำลองธุรกิจ 12 เดือน", "อ่านผลลัพธ์ กราฟ และคำแนะนำ"]
    : ["Choose a preset or enter your baseline", "Run the 12-month simulation", "Review metrics, charts, and advice"];

  return (
    <ol className="mt-6 grid gap-3 text-left sm:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step} className="rounded-xl border bg-canvas/50 p-3">
          <span className="mb-2 grid size-7 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">{index + 1}</span>
          <p className="text-sm leading-5 text-muted">{step}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const { locale, messages } = useLanguage();
  const [inputs, setInputs] = useState(defaultInput);
  const [result, setResult] = useState<SimulationResponse | null>(null);
  const [advisor, setAdvisor] = useState<AdvisorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [advisorLoading, setAdvisorLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runSimulation() {
    setLoading(true); setAdvisorLoading(false); setError(null); setAdvisor(null);
    try {
      const simulation = await createSimulation(inputs);
      setResult(simulation);
      setAdvisorLoading(true);
      try { setAdvisor(await createAdvisorReport(simulation)); }
      catch { setAdvisor(null); }
      finally { setAdvisorLoading(false); }
    }
    catch { setError(messages.dashboard.unable); }
    finally { setLoading(false); }
  }

  function selectPreset(preset: SimulationInput) {
    setInputs(preset);
    setResult(null);
    setAdvisor(null);
    setError(null);
  }

  return (
    <AppShell>
      <section id="overview" className="mb-6 scroll-mt-24 rounded-2xl border bg-surface p-5 shadow-panel sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">{messages.dashboard.eyebrow}</p>
            <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{messages.dashboard.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{messages.dashboard.subtitle}</p>
          </div>
          <a href="#business-setup" className="focus-ring inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
            {messages.form.runSimulation}
          </a>
        </div>
      </section>
      {error && <div role="alert" className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">{error} {messages.dashboard.serverHelp}</div>}
      <div className="grid items-start gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        <BusinessForm value={inputs} onChange={setInputs} onSelectPreset={selectPreset} onSubmit={runSimulation} loading={loading}/>
        {!result ? <section className="panel grid min-h-[520px] place-items-center p-6 text-center sm:p-8"><div className="max-w-3xl"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"><TrendingUp size={24}/></span><h2 className="mt-4 text-xl font-semibold">{messages.dashboard.emptyTitle}</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">{messages.dashboard.emptyDescription}</p><StepGuide locale={locale}/></div></section> : <div aria-live="polite" className="min-w-0 space-y-5">
          <section id="forecast" className="scroll-mt-24 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{messages.nav.forecast}</p>
              <h2 className="mt-1 text-xl font-semibold">{valueOrBusinessName(inputs.businessName)}</h2>
            </div>
            <p className="text-sm text-muted">{messages.header.forecast}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            <MetricCard label={messages.metrics.monthRevenue} value={formatMoney(result.months[0].revenue, locale)} detail={`${inputs.monthlyGrowthRate}% ${messages.metrics.monthlyGrowth}`} icon={Banknote}/>
            <MetricCard label={messages.metrics.monthExpenses} value={formatMoney(result.months[0].totalExpenses, locale)} detail={messages.metrics.fixedVariable} icon={WalletCards}/>
            <MetricCard label={messages.metrics.annualProfit} value={formatMoney(result.summary.annualProfit, locale)} detail={`${formatMoney(result.summary.monthlyProfit, locale)} ${messages.metrics.inMonthOne}`} icon={TrendingUp}/>
            <MetricCard label={messages.metrics.cashAfter} value={formatMoney(result.summary.cashBalanceAfter12Months, locale)} detail={result.summary.runwayMonths === null ? messages.metrics.positiveRunway : `${result.summary.runwayMonths} ${messages.metrics.monthsRunway}`} icon={Landmark}/>
            <MetricCard label={messages.metrics.breakEven} value={result.summary.breakEvenMonth ? `${messages.metrics.month} ${result.summary.breakEvenMonth}` : messages.metrics.notReached} detail={messages.metrics.cumulativeProfit} icon={CalendarCheck}/>
          </div>
          </section>
          <AdvisorCard advisor={advisor} loading={advisorLoading}/>
          <ForecastCharts months={result.months}/>
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.7fr)]"><ScenarioPanel scenarios={result.scenarios}/><HealthScore health={result.health}/></div>
        </div>}
      </div>
    </AppShell>
  );
}

function valueOrBusinessName(name: string) {
  return name.trim() || "Business forecast";
}
