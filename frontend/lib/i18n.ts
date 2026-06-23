export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number];

export const localeStorageKey = "bizsim-locale";

const en = {
  common: { english: "English", thai: "ไทย" },
  nav: { label: "Primary navigation", overview: "Overview", forecast: "Forecast", scenarios: "Scenarios", settings: "Settings", disclaimer: "Forecasts are planning estimates, not financial advice." },
  header: { workspace: "Business planning workspace", forecast: "12-month operating forecast" },
  theme: { light: "Use light theme", dark: "Use dark theme" },
  form: { title: "Business assumptions", subtitle: "Set your current monthly baseline.", businessName: "Business name", initialCapital: "Initial capital", monthlyRevenue: "Monthly revenue", fixedExpenses: "Fixed expenses", variableExpenses: "Variable expenses", monthlyGrowth: "Monthly growth", runSimulation: "Run 12-month simulation", running: "Running forecast…" },
  dashboard: { eyebrow: "BUSINESS OVERVIEW", title: "Plan the next 12 months", subtitle: "Model revenue growth, operating costs, cash position, and downside risk from one baseline.", unable: "Unable to run the simulation.", serverHelp: "Check the backend API URL and try again.", emptyTitle: "Your forecast starts here", emptyDescription: "Review the assumptions and run the simulation to populate business metrics, charts, health score, and scenario comparisons." },
  metrics: { monthRevenue: "Month 1 revenue", monthlyGrowth: "monthly growth", monthExpenses: "Month 1 expenses", fixedVariable: "Fixed + variable", annualProfit: "Annual profit", inMonthOne: "in month 1", cashAfter: "Cash after 12 months", positiveRunway: "Positive forecast runway", monthsRunway: "months runway", breakEven: "Break-even", cumulativeProfit: "Cumulative operating profit", month: "Month", notReached: "Not reached" },
  charts: { cashFlow: "Cash flow", cashFlowNote: "Projected closing cash balance", revenueExpenses: "Revenue vs expenses", revenueExpensesNote: "Monthly operating profile", profitGrowth: "Profit growth", profitGrowthNote: "Monthly net operating profit", cash: "Cash", revenue: "Revenue", expenses: "Expenses", profit: "Profit", monthPrefix: "M" },
  scenarios: { title: "What-if scenarios", subtitle: "Compare annual profit against your baseline.", original: "Original", updated: "New", cashAfter: "Cash after 12 months", increaseCustomers: "Increase customers by 20%", increasePrices: "Increase prices by 10%", increaseExpenses: "Increase expenses by 5,000", hireEmployee: "Hire one employee (+25,000/month)" },
  health: { title: "Business health", subtitle: "Weighted operating strength", of: "of", risk: "RISK", description: "Score combines profitability, cash position, growth, and runway.", profitability: "Profitability", cashFlow: "Cash flow", growth: "Growth", resilience: "Resilience", basedOn: "Based on this 12-month forecast", low: "LOW", medium: "MEDIUM", high: "HIGH" },
  advisor: { eyebrow: "AI BUSINESS ADVISOR", title: "Advisor recommendations", loading: "Generating rule-based business guidance...", risks: "Key risks", opportunities: "Growth opportunities", actions: "Recommended actions" },
} as const;

type TranslationShape = { [Section in keyof typeof en]: { [Key in keyof (typeof en)[Section]]: string } };

const th = {
  common: { english: "English", thai: "ไทย" },
  nav: { label: "เมนูหลัก", overview: "ภาพรวม", forecast: "ประมาณการ", scenarios: "สถานการณ์จำลอง", settings: "ตั้งค่า", disclaimer: "ผลประมาณการใช้เพื่อวางแผนเท่านั้น ไม่ใช่คำแนะนำทางการเงิน" },
  header: { workspace: "พื้นที่วางแผนธุรกิจ", forecast: "ประมาณการดำเนินงาน 12 เดือน" },
  theme: { light: "ใช้ธีมสว่าง", dark: "ใช้ธีมมืด" },
  form: { title: "สมมติฐานธุรกิจ", subtitle: "กำหนดข้อมูลพื้นฐานรายเดือนของธุรกิจ", businessName: "ชื่อธุรกิจ", initialCapital: "เงินทุนเริ่มต้น", monthlyRevenue: "รายได้ต่อเดือน", fixedExpenses: "ค่าใช้จ่ายคงที่", variableExpenses: "ค่าใช้จ่ายผันแปร", monthlyGrowth: "การเติบโตต่อเดือน", runSimulation: "จำลองธุรกิจ 12 เดือน", running: "กำลังคำนวณ…" },
  dashboard: { eyebrow: "ภาพรวมธุรกิจ", title: "วางแผนธุรกิจ 12 เดือนข้างหน้า", subtitle: "จำลองการเติบโตของรายได้ ค่าใช้จ่าย กระแสเงินสด และความเสี่ยงจากข้อมูลพื้นฐานชุดเดียว", unable: "ไม่สามารถจำลองธุรกิจได้", serverHelp: "กรุณาตรวจสอบ URL ของ Backend API แล้วลองอีกครั้ง", emptyTitle: "เริ่มสร้างประมาณการธุรกิจ", emptyDescription: "ตรวจสอบสมมติฐานแล้วเริ่มจำลอง เพื่อดูตัวชี้วัด กราฟ คะแนนสุขภาพธุรกิจ และการเปรียบเทียบสถานการณ์" },
  metrics: { monthRevenue: "รายได้เดือนแรก", monthlyGrowth: "เติบโตต่อเดือน", monthExpenses: "ค่าใช้จ่ายเดือนแรก", fixedVariable: "คงที่ + ผันแปร", annualProfit: "กำไรต่อปี", inMonthOne: "ในเดือนแรก", cashAfter: "เงินสดหลัง 12 เดือน", positiveRunway: "กระแสเงินสดเป็นบวก", monthsRunway: "เดือนที่ธุรกิจอยู่รอดได้", breakEven: "จุดคุ้มทุน", cumulativeProfit: "กำไรจากการดำเนินงานสะสม", month: "เดือนที่", notReached: "ยังไม่ถึงจุดคุ้มทุน" },
  charts: { cashFlow: "กระแสเงินสด", cashFlowNote: "ยอดเงินสดคงเหลือปลายเดือน", revenueExpenses: "รายได้เทียบค่าใช้จ่าย", revenueExpensesNote: "ภาพรวมการดำเนินงานรายเดือน", profitGrowth: "การเติบโตของกำไร", profitGrowthNote: "กำไรสุทธิจากการดำเนินงานรายเดือน", cash: "เงินสด", revenue: "รายได้", expenses: "ค่าใช้จ่าย", profit: "กำไร", monthPrefix: "ด." },
  scenarios: { title: "สถานการณ์ What-if", subtitle: "เปรียบเทียบกำไรต่อปีกับข้อมูลพื้นฐาน", original: "เดิม", updated: "ใหม่", cashAfter: "เงินสดหลัง 12 เดือน", increaseCustomers: "เพิ่มลูกค้า 20%", increasePrices: "เพิ่มราคา 10%", increaseExpenses: "เพิ่มค่าใช้จ่าย 5,000", hireEmployee: "จ้างพนักงานหนึ่งคน (+25,000/เดือน)" },
  health: { title: "สุขภาพธุรกิจ", subtitle: "ความแข็งแรงของการดำเนินงาน", of: "จาก", risk: "ความเสี่ยง", description: "คะแนนรวมความสามารถทำกำไร สถานะเงินสด การเติบโต และระยะเวลาที่ธุรกิจอยู่รอดได้", profitability: "ความสามารถทำกำไร", cashFlow: "กระแสเงินสด", growth: "การเติบโต", resilience: "ความยืดหยุ่น", basedOn: "อ้างอิงจากประมาณการ 12 เดือน", low: "ต่ำ", medium: "ปานกลาง", high: "สูง" },
  advisor: { eyebrow: "ที่ปรึกษาธุรกิจ AI", title: "คำแนะนำทางธุรกิจ", loading: "กำลังสร้างคำแนะนำจากกฎธุรกิจ...", risks: "ความเสี่ยงหลัก", opportunities: "โอกาสเติบโต", actions: "คำแนะนำที่ควรทำ" },
} satisfies TranslationShape;

export const messages = { en, th };
export type Messages = TranslationShape;

export function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "th";
}

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
