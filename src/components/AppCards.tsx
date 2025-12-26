import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface cardPropsType {
  title: string;
  description: string;
  content: string;
}

export default function AppCards({
  title,
  description,
  content,
}: cardPropsType) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p
          className={`text-4xl font-bold ${
            title === "Income"
              ? "text-green-400"
              : title === "Expense"
              ? "text-red-400"
              : "text-black"
          }`}
        >
          {content}
        </p>
      </CardContent>
    </Card>
  );
}
