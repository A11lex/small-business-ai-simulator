import { BarChart3, Building2, CircleGauge, FlaskConical, Settings2 } from "lucide-react";
import type { ReactNode } from "react";
import { LanguageSwitcher, useLanguage } from "./language-provider";
import { ThemeToggle } from "./theme-toggle";

export function AppShell({ children }: { children: ReactNode }) {
  const { messages } = useLanguage();
  const navigation = [
    { label: messages.nav.overview, icon: CircleGauge, href: "#overview", active: true },
    { label: messages.nav.forecast, icon: BarChart3, href: "#forecast" },
    { label: messages.nav.scenarios, icon: FlaskConical, href: "#scenarios" },
    { label: messages.advisor.title, icon: Settings2, href: "#advisor" },
  ];
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[224px_1fr]">
      <aside className="hidden border-r bg-surface lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2.5 border-b px-5">
          <span className="grid size-8 place-items-center rounded-lg bg-emerald-600 text-white"><Building2 size={17} /></span>
          <span className="font-semibold tracking-tight">BizSim AI</span>
        </div>
        <nav className="space-y-1 p-3" aria-label={messages.nav.label}>
          {navigation.map(({ label, icon: Icon, href, active }) => (
            <a key={label} href={href} aria-current={active ? "page" : undefined} className={`focus-ring flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-emerald-50 hover:text-emerald-800 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-300 ${active ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300" : "text-muted"}`}>
              <Icon size={17} />{label}
            </a>
          ))}
        </nav>
        <div className="mt-auto border-t p-4 text-xs leading-5 text-muted">{messages.nav.disclaimer}</div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-surface/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5 lg:hidden"><span className="grid size-8 place-items-center rounded-lg bg-emerald-600 text-white"><Building2 size={17} /></span><b>BizSim AI</b></div>
          <div className="hidden lg:block"><p className="text-sm font-medium">{messages.header.workspace}</p><p className="text-xs text-muted">{messages.header.forecast}</p></div>
          <div className="flex items-center gap-2"><LanguageSwitcher/><ThemeToggle /></div>
        </header>
        <main className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
