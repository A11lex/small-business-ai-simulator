import type { Locale } from "./i18n";
import type { SimulationInput } from "./types";

export type DemoPresetId = "tattoo-shop" | "nail-salon" | "coffee-shop" | "online-store";

export interface DemoPreset {
  id: DemoPresetId;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
  input: SimulationInput;
}

export const demoPresets: DemoPreset[] = [
  {
    id: "tattoo-shop",
    label: { en: "Tattoo Shop", th: "ร้านสัก" },
    description: { en: "Appointment-based creative studio", th: "สตูดิโองานศิลปะที่รับลูกค้าตามนัด" },
    input: {
      businessName: "Inkline Tattoo Studio",
      initialCapital: 180000,
      monthlyRevenue: 145000,
      monthlyFixedExpenses: 52000,
      monthlyVariableExpenses: 26000,
      monthlyGrowthRate: 4.5,
    },
  },
  {
    id: "nail-salon",
    label: { en: "Nail Salon", th: "ร้านทำเล็บ" },
    description: { en: "Local beauty service business", th: "ธุรกิจบริการความงามในพื้นที่" },
    input: {
      businessName: "Glow Nail Bar",
      initialCapital: 120000,
      monthlyRevenue: 95000,
      monthlyFixedExpenses: 38000,
      monthlyVariableExpenses: 18000,
      monthlyGrowthRate: 3.5,
    },
  },
  {
    id: "coffee-shop",
    label: { en: "Coffee Shop", th: "ร้านกาแฟ" },
    description: { en: "Neighborhood cafe with steady foot traffic", th: "คาเฟ่ย่านชุมชนที่มีลูกค้าเข้าร้านสม่ำเสมอ" },
    input: {
      businessName: "Morning Bean Coffee",
      initialCapital: 250000,
      monthlyRevenue: 180000,
      monthlyFixedExpenses: 82000,
      monthlyVariableExpenses: 52000,
      monthlyGrowthRate: 2.8,
    },
  },
  {
    id: "online-store",
    label: { en: "Online Store", th: "ร้านค้าออนไลน์" },
    description: { en: "Small ecommerce brand with paid acquisition", th: "แบรนด์อีคอมเมิร์ซขนาดเล็กที่ใช้โฆษณาออนไลน์" },
    input: {
      businessName: "Urban Cart Online Store",
      initialCapital: 90000,
      monthlyRevenue: 130000,
      monthlyFixedExpenses: 24000,
      monthlyVariableExpenses: 64000,
      monthlyGrowthRate: 6,
    },
  },
];

export function getDemoPresetById(id: DemoPresetId): DemoPreset {
  const preset = demoPresets.find((item) => item.id === id);
  if (!preset) {
    throw new Error(`Unknown demo preset: ${id}`);
  }

  return { ...preset, input: { ...preset.input } };
}
