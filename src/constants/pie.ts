import { type ChartConfig } from "@/components/ui/chart";

export const chartData = [
  { type: "income", report: 275, fill: "var(--color-income)" },
  { type: "expense", report: 200, fill: "var(--color-expense)" },
];

export const chartConfig = {
  report: {
    label: "Report",
  },
  income: {
    label: "Income",
    color: "#4ade80",
  },
  expense: {
    label: "Expense",
    color: "#f87171",
  },
} satisfies ChartConfig;
