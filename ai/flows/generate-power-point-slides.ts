'use server';

/**
 * @fileOverview Generates PowerPoint slides from uploaded documents using Gemini Pro.
 *
 * - generatePowerPointSlides - A function that takes document content and generates PowerPoint slides.
 * - GeneratePowerPointSlidesInput - The input type for the generatePowerPointSlides function.
 * - GeneratePowerPointSlidesOutput - The return type for the generatePowerPointSlides function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePowerPointSlidesInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document to generate slides from.'),
});
export type GeneratePowerPointSlidesInput = z.infer<
  typeof GeneratePowerPointSlidesInputSchema
>;

const SlideSchema = z.object({
  text: z.string().describe('The text content of the slide.'),
  imageQuery: z
    .string()
    .describe(
      'A short, descriptive query for generating a background image for this slide.'
    ),
});

const SlideDeckSchema = z.object({
  slides: z
    .array(SlideSchema)
    .describe(
      'An array of slide objects, each with text and an image query.'
    ),
});

const FinalSlideSchema = z.object({
  text: z.string(),
  imageUrl: z.string(),
});

const GeneratePowerPointSlidesOutputSchema = z.object({
  slides: z.array(FinalSlideSchema),
});

export type GeneratePowerPointSlidesOutput = z.infer<
  typeof GeneratePowerPointSlidesOutputSchema
>;

export async function generatePowerPointSlides(
  input: GeneratePowerPointSlidesInput
): Promise<GeneratePowerPointSlidesOutput> {
  return generatePowerPointSlidesFlow(input);
}

const slideContentPrompt = ai.definePrompt({
  name: 'generatePowerPointSlidesPrompt',
  input: {schema: GeneratePowerPointSlidesInputSchema},
  output: {schema: SlideDeckSchema},
  prompt: `You are an expert at creating concise and informative PowerPoint slides.

  Given the following document content, generate a set of PowerPoint slides that summarize the key points.
  For each slide, provide the text content and a short, descriptive query (2-3 words) that can be used to find a suitable background image.

  Document Content: {{{documentContent}}}

  Return the slides as an array of objects, each containing 'text' and 'imageQuery'.
  `,
});

const generatePowerPointSlidesFlow = ai.defineFlow(
  {
    name: 'generatePowerPointSlidesFlow',
    inputSchema: GeneratePowerPointSlidesInputSchema,
    outputSchema: GeneratePowerPointSlidesOutputSchema,
  },
  async input => {
    // Step 1: Generate slide text and image queries
    const {output: slideDeck} = await slideContentPrompt(input);
    if (!slideDeck?.slides) {
      throw new Error('Failed to generate slide content.');
    }

    // Step 2: Generate images for each slide in parallel
    const imagePromises = slideDeck.slides.map(async slide => {
      try {
        const {media} = await ai.generate({
          model: 'googleai/gemini-2.5-flash-image-preview',
          prompt: `Generate a professional and relevant background image for a presentation slide with the topic: "${slide.imageQuery}". The image should be subtle and not distract from the main text.`,
          config: {
            responseModalities: ['IMAGE', 'TEXT'],
          },
        });
        return {
          text: slide.text,
          imageUrl: media.url || '', // Use empty string if URL is missing
        };
      } catch (error) {
        console.error(
          `Failed to generate image for query: "${slide.imageQuery}"`,
          error
        );
        // Return with a placeholder or empty URL on failure
        return {
          text: slide.text,
          imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
            slide.imageQuery
          )}/1280/720`,
        };
      }
    });

    const slides = await Promise.all(imagePromises);

    return {slides};
  }
);
