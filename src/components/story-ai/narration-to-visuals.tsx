'use client';

import { realTimeVisualsFromNarration } from '@/ai/flows/real-time-visuals-from-narration';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mic, Sparkles, ImageOff } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  narration: z.string().min(10, {
    message: 'Narration must be at least 10 characters.',
  }),
});

export function NarrationToVisuals() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      narration: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setImageUrl(null);
    setFallbackText(null);
    try {
      const result = await realTimeVisualsFromNarration({ speechText: values.narration });
      if (result.generatedImage) {
        setImageUrl(result.generatedImage);
      } else if (result.fallbackText) {
        setFallbackText(result.fallbackText);
        toast({
          title: 'Image Generation Skipped',
          description: 'Displaying text description instead. This may be due to API restrictions.',
        });
      } else {
        throw new Error('Image generation failed and no fallback text was provided.');
      }
    } catch (error) {
      console.error(error);
      setFallbackText('There was a problem generating the visual.');
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem generating the visual. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const showImage = !isLoading && imageUrl;
  const showFallback = !isLoading && !imageUrl && fallbackText;
  const showPlaceholder = !isLoading && !imageUrl && !fallbackText;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Sparkles className="w-6 h-6 text-primary" />
          Real-time Storytelling Canvas
        </CardTitle>
        <CardDescription>
          Type a scene description, and watch AI bring it to life. This simulates real-time speech-to-text narration.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="aspect-video w-full rounded-lg overflow-hidden border-2 border-dashed flex items-center justify-center bg-muted/50">
          {isLoading ? (
            <Skeleton className="w-full h-full" />
          ) : showImage ? (
            <Image
              src={imageUrl}
              alt="Generated visual from narration"
              width={1600}
              height={900}
              className="w-full h-full object-cover transition-all duration-500 ease-in-out animate-in fade-in"
              data-ai-hint="story scene"
            />
          ) : showFallback ? (
            <div className="text-center text-muted-foreground p-4">
                <ImageOff className="mx-auto h-12 w-12" />
                <p className="mt-2 font-semibold">Image not available</p>
                <p className="mt-2 text-sm italic">"{fallbackText}"</p>
            </div>
          ) : showPlaceholder ? (
            <div className="text-center text-muted-foreground p-4">
              <Sparkles className="mx-auto h-12 w-12" />
              <p className="mt-2">Your generated story visual will appear here</p>
            </div>
          ): null}
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="narration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Narration</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A majestic castle on a floating island at sunrise..."
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform duration-200">
              <Mic className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Visual'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
