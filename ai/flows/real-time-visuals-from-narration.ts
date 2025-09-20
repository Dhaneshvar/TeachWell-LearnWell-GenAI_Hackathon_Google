'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// ================================
// Input & Output Schemas
// ================================
const RealTimeVisualsFromNarrationInputSchema = z.object({
  speechText: z.string().min(1, 'Narration cannot be empty.'),
});
export type RealTimeVisualsFromNarrationInput = z.infer<
  typeof RealTimeVisualsFromNarrationInputSchema
>;

const RealTimeVisualsFromNarrationOutputSchema = z.object({
  generatedImage: z
    .string()
    .optional()
    .describe('Base64 data URI of the generated image.'),
  fallbackText: z
    .string()
    .optional()
    .describe('Fallback text if image generation fails.'),
});
export type RealTimeVisualsFromNarrationOutput = z.infer<
  typeof RealTimeVisualsFromNarrationOutputSchema
>;

// ================================
// Helper: Convert Hugging Face image to Base64
// ================================
async function fetchHuggingFaceImage(prompt: string): Promise<string> {
  const HF_API_TOKEN = process.env.HF_API_TOKEN;
  console.log('Using Hugging Face API for image generation.');

  if (!HF_API_TOKEN) {
    throw new Error(
      'Missing HF_API_TOKEN in environment variables. Please add it to your .env file.'
    );
  }

  const response = await fetch(
    'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({inputs: prompt}),
    }
  );

  const contentType = response.headers.get('content-type') || '';
  console.log('Hugging Face API response content type:', contentType);

  if (contentType.includes('application/json')) {
    // JSON response usually indicates an error or a model that is loading
    const data = await response.json();
    console.error('Hugging Face API returned JSON:', data);
    let errorMessage = 'Hugging Face API returned an error.';
    if (data.error) {
        errorMessage = `Hugging Face Error: ${data.error}`;
    }
    if (data.estimated_time) {
        errorMessage = `The model is currently loading. Please try again in ${Math.ceil(data.estimated_time)} seconds.`;
    }
    throw new Error(errorMessage);
  }

  // If the response is not JSON, we assume it's the image binary
  console.log('Successfully received image binary from Hugging Face.');
  const buffer = Buffer.from(await response.arrayBuffer());
  return `data:image/jpeg;base64,${buffer.toString('base64')}`;
}

// ================================
// Main Flow
// ================================
export async function realTimeVisualsFromNarration(
  input: RealTimeVisualsFromNarrationInput
): Promise<RealTimeVisualsFromNarrationOutput> {
  try {
    console.log('Received narration:', input.speechText);
    const prompt = `A child-friendly, vibrant, storybook-style illustration for: "${input.speechText}"`;
    
    console.log('Attempting to generate image with Hugging Face...');
    const imageBase64 = await fetchHuggingFaceImage(prompt);
    console.log('Image generation successful.');

    return {generatedImage: imageBase64};
  } catch (error: any) {
    console.error('Image generation failed:', error.message);

    try {
        // Fallback to text generation if image fails
        console.log('Falling back to text generation with Gemini...');
        const {text} = await ai.generate({
            model: 'googleai/gemini-2.5-flash',
            prompt: `Describe the following scene in a short, single sentence for a children's storybook: ${input.speechText}`,
        });

        const fallbackText = text || `Illustration for: "${input.speechText}"`;
        console.log('Fallback text generated:', fallbackText);
        return {fallbackText};

    } catch (fallbackError: any) {
        console.error('Fallback text generation also failed:', fallbackError.message);
        const ultimateFallback = `Illustration for: "${input.speechText}" (service unavailable)`;
        return { fallbackText: ultimateFallback };
    }
  }
}
