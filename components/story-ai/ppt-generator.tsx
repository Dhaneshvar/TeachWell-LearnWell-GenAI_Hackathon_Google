'use client';

import { generatePowerPointSlides } from '@/ai/flows/generate-power-point-slides';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { FileSliders, Upload, Download } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import pptxgen from 'pptxgenjs';

const formSchema = z.object({
  documentContent: z.string().min(50, {
    message: 'Document content must be at least 50 characters.',
  }),
});

type Slide = {
  text: string;
  imageUrl: string;
};

export function PptGenerator() {
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      documentContent: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSlides(null);
    try {
      const result = await generatePowerPointSlides({ documentContent: values.documentContent });
      if (result.slides && result.slides.length > 0) {
        setSlides(result.slides);
      } else {
        throw new Error('Slide generation failed to produce slides.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem generating the slides. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDownload() {
    if (!slides) return;
    setIsDownloading(true);
    try {
      const pres = new pptxgen();
      
      for (const slideData of slides) {
        const slide = pres.addSlide();

        // Add background image from data URI or path
        if (slideData.imageUrl) {
          if (slideData.imageUrl.startsWith('data:')) {
            slide.background = { data: slideData.imageUrl };
          } else {
            slide.background = { path: slideData.imageUrl };
          }
        }

        // Add text box with semi-transparent background for readability
        slide.addText(slideData.text, {
          x: 0.5,
          y: '40%',
          w: '90%',
          h: '50%',
          align: 'center',
          valign: 'middle',
          fontSize: 24,
          fontFace: 'Arial',
          color: 'FFFFFF',
          fill: { color: '000000', transparency: 50 },
        });
      }

      await pres.writeFile({ fileName: 'StoryAI-Presentation.pptx' });
    } catch (error) {
        console.error(error);
        toast({
            variant: 'destructive',
            title: 'Download Failed',
            description: 'Could not generate the PowerPoint file.',
        });
    } finally {
        setIsDownloading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <FileSliders className="w-6 h-6 text-primary" />
          PPT Slide Generator
        </CardTitle>
        <CardDescription>
          Paste your document content here to automatically generate summary slides for a presentation.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="documentContent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Document Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste the full text from your document here..."
                      className="resize-none"
                      rows={8}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform duration-200">
              <Upload className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Slides'}
            </Button>
          </form>
        </Form>
        <div className="flex-grow mt-4 flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-muted-foreground">Generated Slides:</h3>
            {slides && (
                <Button onClick={handleDownload} disabled={isDownloading} size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? 'Downloading...' : 'Download PPT'}
                </Button>
            )}
          </div>
          <div className="h-[250px] rounded-lg border-2 border-dashed flex items-center justify-center bg-muted/50 p-4">
            {isLoading ? (
              <div className="w-full flex items-center justify-center">
                 <Skeleton className="h-40 w-full" />
              </div>
            ) : slides ? (
              <Carousel className="w-full max-w-sm">
                <CarouselContent>
                  {slides.map((slide, index) => (
                    <CarouselItem key={index}>
                      <div className="p-1">
                        <Card className="bg-background overflow-hidden">
                          <CardContent className="relative flex flex-col items-center justify-center p-4 aspect-video">
                            {slide.imageUrl && (
                              <Image
                                src={slide.imageUrl}
                                alt={`Background for slide ${index + 1}`}
                                fill
                                className="object-cover"
                                data-ai-hint="presentation background"
                              />
                            )}
                             <div className="absolute inset-0 bg-black/50" />
                            <p className="relative z-10 text-sm text-center text-white p-2 rounded-md bg-black/20 backdrop-blur-sm">
                              {slide.text}
                            </p>
                            <span className="absolute bottom-2 right-2 text-xs text-white z-10">{index + 1} / {slides.length}</span>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            ) : (
              <div className="text-center text-muted-foreground">
                <FileSliders className="mx-auto h-12 w-12" />
                <p className="mt-2 text-sm">Your generated slides will appear here</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
