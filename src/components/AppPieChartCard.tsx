import { Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";
import { chartConfig, chartData } from "@/constants/pie";

export default function AppPieChartCard() {
  return (
    <Card className="h-full lg:mr-2">
      <CardHeader>
        <CardTitle>Annual Finance Report</CardTitle>
        <CardDescription>Year - 2025</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="report"
              nameKey="type"
              innerRadius={30}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
}
