import { PageHeader } from "@/components/page-header";

export default function TodosPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="To-Do List"
        description="This feature is coming soon. Stay organized and focused on what matters most."
      />
      <div className="text-center text-muted-foreground">
        <p>Check back later for updates!</p>
      </div>
    </div>
  );
}
