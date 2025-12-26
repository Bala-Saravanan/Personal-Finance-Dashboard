import AppCards from "./components/AppCards";
import AppCharts from "./components/AppCharts";
import AppPieChartCard from "./components/AppPieChartCard";
import AppSidebar from "./components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { cardData } from "./constants/card";

export default function App() {
  return (
    <>
      <SidebarProvider defaultOpen={true}>
        <AppSidebar />
        <main className="w-full">
          <div className="flex h-16 items-center gap-4 border-b px-2">
            <SidebarTrigger />
            <h1 className="font-semibold">Personal Finance Dashboard</h1>
          </div>
          <div>
            {/* <h1 className="">Jan Month Report</h1> */}
            <div className="flex flex-wrap justify-center items-center m-2 gap-2">
              {cardData.map(({ title, description, content }) => (
                <div className="flex shrink-0 min-w-75 grow">
                  <AppCards
                    title={title}
                    description={description}
                    content={content}
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="col-span-8">
                <AppCharts />
              </div>
              <div className="col-span-4 m-2 lg:m-0">
                <AppPieChartCard />
              </div>
            </div>
          </div>
        </main>
      </SidebarProvider>
    </>
  );
}
