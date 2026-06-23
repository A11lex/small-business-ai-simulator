"use client";

import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import type { FormEvent } from "react";
import { demoPresets } from "@/lib/demo-presets";
import type { SimulationInput } from "@/lib/types";
import { useLanguage } from "./language-provider";

interface Props {
  value: SimulationInput;
  onChange: (value: SimulationInput) => void;
  onSelectPreset: (value: SimulationInput) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function BusinessForm({ value, onChange, onSelectPreset, onSubmit, loading }: Props) {
  const { locale, messages } = useLanguage();
  const activePresetId = demoPresets.find((preset) => preset.input.businessName === value.businessName)?.id;
  const fields: { key: keyof SimulationInput; label: string; suffix?: string }[] = [
    { key: "initialCapital", label: messages.form.initialCapital },
    { key: "monthlyRevenue", label: messages.form.monthlyRevenue },
    { key: "monthlyFixedExpenses", label: messages.form.fixedExpenses },
    { key: "monthlyVariableExpenses", label: messages.form.variableExpenses },
    { key: "monthlyGrowthRate", label: messages.form.monthlyGrowth, suffix: "%" },
  ];
  function submit(event: FormEvent) { event.preventDefault(); onSubmit(); }

  return (
    <form id="business-setup" onSubmit={submit} className="panel overflow-hidden lg:sticky lg:top-24">
      <div className="flex items-start gap-3 border-b p-5">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"><Calculator size={18} /></span>
        <div><h2 className="font-semibold">{messages.form.title}</h2><p className="mt-0.5 text-sm text-muted">{messages.form.subtitle}</p></div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{locale === "th" ? "ข้อมูลตัวอย่าง" : "Demo presets"}</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {demoPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset({ ...preset.input })}
                aria-pressed={activePresetId === preset.id}
                className={`focus-ring min-h-20 rounded-lg border bg-surface px-3 py-2 text-left text-sm transition hover:border-emerald-300 hover:bg-emerald-50/70 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/30 ${activePresetId === preset.id ? "border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500/40 dark:bg-emerald-950/30" : ""}`}
              >
                <span className="flex items-center justify-between gap-2 font-medium">{preset.label[locale]} {activePresetId === preset.id && <CheckCircle2 size={15} className="shrink-0 text-brand" />}</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted">{preset.description[locale]}</span>
              </button>
            ))}
          </div>
        </div>
        <label className="block text-sm font-medium">{messages.form.businessName}
          <input required maxLength={120} value={value.businessName} onChange={(e) => onChange({ ...value, businessName: e.target.value })} className="focus-ring mt-1.5 min-h-11 w-full rounded-lg border bg-canvas px-3 py-2.5 text-sm" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {fields.map((field) => (
            <label key={field.key} className="block text-sm font-medium">{field.label}
              <div className="relative mt-1.5">
                <input required type="number" inputMode="decimal" min={field.key === "monthlyGrowthRate" ? -100 : 0} step="0.01" value={value[field.key]} onChange={(e) => onChange({ ...value, [field.key]: Number(e.target.value) })} className="focus-ring min-h-11 w-full rounded-lg border bg-canvas px-3 py-2.5 pr-8 text-sm" />
                {field.suffix && <span className="absolute right-3 top-2.5 text-sm text-muted">{field.suffix}</span>}
              </div>
            </label>
          ))}
        </div>
        <button disabled={loading} aria-busy={loading} className="focus-ring flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60">
          {loading ? messages.form.running : messages.form.runSimulation}<ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}
