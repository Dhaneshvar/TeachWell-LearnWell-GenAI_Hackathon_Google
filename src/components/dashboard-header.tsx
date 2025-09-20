import { Home, BookImage } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <BookImage className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-wider">
            TeachWell-LearnWell-GenAI_Hackathon_Google
          </span>
        </Link>
        <Link href="/">
          <Button variant="ghost" size="sm">
            <Home className="mr-2 h-4 w-4" />
            Home
          </Button>
        </Link>
      </div>
    </header>
  );
}
