'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useIsMobile } from '@/hooks/use-mobile';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function StoryFeed() {
  const isMobile = useIsMobile();
  const stories = PlaceHolderImages;

  if (isMobile) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Latest Story</CardTitle>
          <CardDescription>Swipe to follow the adventure!</CardDescription>
        </CardHeader>
        <CardContent>
          <Carousel className="w-full">
            <CarouselContent>
              {stories.map((story, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex flex-col gap-4 p-4">
                        <div className="aspect-video overflow-hidden rounded-lg">
                          <Image
                            src={story.imageUrl}
                            alt={story.description}
                            width={600}
                            height={400}
                            className="w-full h-full object-cover"
                            data-ai-hint={story.imageHint}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground text-center">
                          {story.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Latest Story</CardTitle>
        <CardDescription>Follow the comic-strip adventure below.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {stories.map((story) => (
          <div key={story.id} className="group overflow-hidden rounded-lg border bg-card p-4 transition-all hover:shadow-lg">
            <div className="aspect-video overflow-hidden rounded-md mb-4">
              <Image
                src={story.imageUrl}
                alt={story.description}
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={story.imageHint}
              />
            </div>
            <p className="text-sm text-muted-foreground">{story.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
