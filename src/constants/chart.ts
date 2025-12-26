import { type ChartConfig } from "@/components/ui/chart";

export const chartData = [
  { month: "January", income: 186, expense: 80 },
  { month: "February", income: 305, expense: 200 },
  { month: "March", income: 237, expense: 120 },
  { month: "April", income: 73, expense: 190 },
  { month: "May", income: 209, expense: 130 },
  { month: "June", income: 214, expense: 140 },
  { month: "July", income: 273, expense: 180 },
  { month: "August", income: 301, expense: 270 },
  { month: "September", income: 175, expense: 200 },
  { month: "October", income: 283, expense: 215 },
  { month: "November", income: 222, expense: 150 },
  { month: "December", income: 234, expense: 200 },
];

export const chartConfig = {
  income: {
    label: "income",
    color: "#4ade80",
  },
  expense: {
    label: "expense",
    color: "#f87171",
  },
} satisfies ChartConfig;
