import { DashboardHeader } from '@/components/dashboard-header';
import { NarrationToVisuals } from '@/components/story-ai/narration-to-visuals';
import { PptGenerator } from '@/components/story-ai/ppt-generator';
import { Card } from '@/components/ui/card';

export default function TeacherPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h1 className="text-3xl font-semibold tracking-wide">
            Teacher Dashboard
          </h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <NarrationToVisuals />
          </div>
          <div className="lg:col-span-3">
            <PptGenerator />
          </div>
        </div>
      </main>
    </div>
  );
}
