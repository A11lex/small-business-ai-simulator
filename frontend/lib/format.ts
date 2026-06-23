import type { Locale } from "./i18n";

export const formatMoney = (value: number, locale: Locale = "en") =>
  new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US", { maximumFractionDigits: 0 }).format(value);

export const formatPercent = (value: number, locale: Locale = "en") =>
  `${value > 0 ? "+" : ""}${new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US", { maximumFractionDigits: 1 }).format(value)}%`;
