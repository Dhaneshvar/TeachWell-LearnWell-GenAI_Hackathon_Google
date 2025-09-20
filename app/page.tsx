import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookHeart, GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-background">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary-foreground to-muted-foreground">
          TeachWell-LearnWell-GenAI_Hackathon_Google
        </h1>
        <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
          Unlock the power of storytelling with AI. Create engaging, visually rich narratives for your students or embark on a magical learning journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Link href="/teacher">
          <Card className="h-full group hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 ease-in-out transform hover:-translate-y-2">
            <CardHeader className="items-center text-center">
              <div className="p-4 bg-primary/20 rounded-full mb-4 group-hover:bg-primary transition-colors">
                <BookHeart className="w-10 h-10 text-primary-foreground group-hover:text-white" />
              </div>
              <CardTitle className="text-3xl font-bold tracking-wide">
                I'm a Teacher
              </CardTitle>
              <CardDescription className="text-base">
                Craft stories, generate slides, and inspire your classroom.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-semibold text-primary-foreground group-hover:underline">
                Go to Teacher Dashboard &rarr;
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/student">
          <Card className="h-full group hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 ease-in-out transform hover:-translate-y-2">
            <CardHeader className="items-center text-center">
              <div className="p-4 bg-secondary rounded-full mb-4 group-hover:bg-primary transition-colors">
                <GraduationCap className="w-10 h-10 text-secondary-foreground group-hover:text-white" />
              </div>
              <CardTitle className="text-3xl font-bold tracking-wide">
                I'm a Student
              </CardTitle>
              <CardDescription className="text-base">
                Explore stories, track your progress, and learn with an AI tutor.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-semibold text-secondary-foreground group-hover:underline">
                Go to Student Dashboard &rarr;
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </main>
  );
}
