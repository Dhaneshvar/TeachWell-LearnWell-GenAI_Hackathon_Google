import { DashboardHeader } from '@/components/dashboard-header';
import { LearningChatbot } from '@/components/story-ai/learning-chatbot';
import { StoryFeed } from '@/components/story-ai/story-feed';
import { StudentProgress } from '@/components/story-ai/student-progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function StudentPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader />
      <main className="flex-1 p-4 md:p-8">
        <h1 className="text-3xl font-semibold tracking-wide mb-6">
          Student Dashboard
        </h1>

        <Tabs defaultValue="progress" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
            <TabsTrigger value="progress">My Progress</TabsTrigger>
            <TabsTrigger value="learn">Learning Hub</TabsTrigger>
          </TabsList>
          <TabsContent value="progress" className="mt-6">
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-3">
                <StudentProgress />
              </div>
              <div className="md:col-span-8 lg:col-span-9">
                <StoryFeed />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="learn" className="mt-6">
             <div className="w-full max-w-3xl mx-auto">
                <LearningChatbot />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
