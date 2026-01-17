import { PageHeader } from "@/components/page-header";
import { StudySchedulerClient } from "@/components/study-scheduler-client";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function StudySchedulerPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'study-session');

  return (
    <div className="flex flex-col gap-8">
      <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-lg">
        {heroImage && (
           <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="text-center text-white">
            <PageHeader
              title="AI Study Scheduler"
              description="Let AI craft the perfect study plan for you."
              className="text-shadow"
            />
          </div>
        </div>
      </div>

      <StudySchedulerClient />
    </div>
  );
}
