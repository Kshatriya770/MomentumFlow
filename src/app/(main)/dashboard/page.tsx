
import { PageHeader } from "@/components/page-header";
import { DailyHabits } from "@/components/dashboard/daily-habits";
import { WaterTracker } from "@/components/dashboard/water-tracker";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <PageHeader
        title="Dashboard"
        description="Here's your overview for today. Stay focused and keep up the momentum!"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2 lg:col-span-2">
          <Suspense fallback={<Skeleton className="h-72 w-full" />}>
            <DailyHabits />
          </Suspense>
        </div>
        <div className="lg:col-span-1">
          <Suspense fallback={<Skeleton className="h-72 w-full" />}>
            <WaterTracker />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
