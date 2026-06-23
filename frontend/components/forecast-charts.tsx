"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMoney } from "@/lib/format";
import type { MonthlyForecast } from "@/lib/types";
import { useLanguage } from "./language-provider";

const axis = { fontSize: 11, fill: "#94a3b8" };
const chartMargin = { top: 8, right: 8, bottom: 0, left: -14 };

function ChartFrame({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return <section className="panel min-w-0 p-5"><div className="mb-5 flex items-start justify-between gap-3"><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs text-muted">{note}</p></div><span className="rounded-full bg-canvas px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted">12M</span></div><div className="h-64">{children}</div></section>;
}

const tooltipStyle = { borderRadius: 8, border: "1px solid #cbd5e1", fontSize: 12 };

export function ForecastCharts({ months }: { months: MonthlyForecast[] }) {
  const { locale, messages } = useLanguage();
  const data = months.map((row) => ({ ...row, name: `${messages.charts.monthPrefix}${row.month}` }));
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <ChartFrame title={messages.charts.cashFlow} note={messages.charts.cashFlowNote}>
        <ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={chartMargin}><defs><linearGradient id="cashFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#059669" stopOpacity={0.25}/><stop offset="100%" stopColor="#059669" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.18}/><XAxis dataKey="name" tick={axis} axisLine={false} tickLine={false}/><YAxis tick={axis} axisLine={false} tickLine={false} tickFormatter={(v) => formatMoney(v, locale)}/><Tooltip formatter={(v) => formatMoney(Number(v), locale)} contentStyle={tooltipStyle}/><Area type="monotone" dataKey="cashBalance" name={messages.charts.cash} stroke="#059669" fill="url(#cashFill)" strokeWidth={2}/></AreaChart></ResponsiveContainer>
      </ChartFrame>
      <ChartFrame title={messages.charts.revenueExpenses} note={messages.charts.revenueExpensesNote}>
        <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={chartMargin}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.18}/><XAxis dataKey="name" tick={axis} axisLine={false} tickLine={false}/><YAxis tick={axis} axisLine={false} tickLine={false} tickFormatter={(v) => formatMoney(v, locale)}/><Tooltip formatter={(v) => formatMoney(Number(v), locale)} contentStyle={tooltipStyle}/><Bar dataKey="revenue" name={messages.charts.revenue} fill="#059669" radius={[3,3,0,0]}/><Bar dataKey="totalExpenses" name={messages.charts.expenses} fill="#94a3b8" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer>
      </ChartFrame>
      <ChartFrame title={messages.charts.profitGrowth} note={messages.charts.profitGrowthNote}>
        <ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={chartMargin}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.18}/><XAxis dataKey="name" tick={axis} axisLine={false} tickLine={false}/><YAxis tick={axis} axisLine={false} tickLine={false} tickFormatter={(v) => formatMoney(v, locale)}/><Tooltip formatter={(v) => formatMoney(Number(v), locale)} contentStyle={tooltipStyle}/><Line type="monotone" dataKey="profit" name={messages.charts.profit} stroke="#0f766e" strokeWidth={2.5} dot={false}/></LineChart></ResponsiveContainer>
      </ChartFrame>
    </div>
  );
}
