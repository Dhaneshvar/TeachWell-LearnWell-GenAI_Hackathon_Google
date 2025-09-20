'use server';

/**
 * @fileOverview A learning resource chatbot that answers questions, suggests YouTube videos, and provides other learning resources.
 *
 * - learningResourceChatbot - A function that handles the chatbot interactions.
 * - LearningResourceChatbotInput - The input type for the learningResourceChatbot function.
 * - LearningResourceChatbotOutput - The return type for the learningResourceChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchYoutube } from '../tools/youtube-search';

const LearningResourceChatbotInputSchema = z.object({
  question: z.string().describe('The question from the student.'),
  context: z.string().optional().describe('Context about the learning material.'),
});
export type LearningResourceChatbotInput = z.infer<typeof LearningResourceChatbotInputSchema>;

const LearningResourceChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
  youtubeLinks: z.array(z.string()).describe('Relevant YouTube video links.'),
  otherResources: z.array(z.string()).describe('Other learning resources.'),
});
export type LearningResourceChatbotOutput = z.infer<typeof LearningResourceChatbotOutputSchema>;

export async function learningResourceChatbot(input: LearningResourceChatbotInput): Promise<LearningResourceChatbotOutput> {
  return learningResourceChatbotFlow(input);
}

const learningResourceChatbotPrompt = ai.definePrompt({
  name: 'learningResourceChatbotPrompt',
  input: {schema: LearningResourceChatbotInputSchema},
  output: {schema: LearningResourceChatbotOutputSchema},
  tools: [searchYoutube],
  prompt: `You are a helpful chatbot designed to assist students with their learning.

  Your primary goal is to answer the student's question based on the provided context. 
  
  You MUST also use the provided searchYoutube tool to find 1 to 3 relevant YouTube videos that can help the student understand the material better. When calling the tool, construct a concise and effective search query based on the student's question.
  
  Also, provide a list of other learning resources (e.g., websites, articles) if you think they are relevant. If you can't find any, return an empty array.

  Context: {{{context}}}
  Question: {{{question}}}

  Format your final response as a JSON object with the fields "answer", "youtubeLinks", and "otherResources".
  `,
});

const learningResourceChatbotFlow = ai.defineFlow(
  {
    name: 'learningResourceChatbotFlow',
    inputSchema: LearningResourceChatbotInputSchema,
    outputSchema: LearningResourceChatbotOutputSchema,
  },
  async input => {
    const {output} = await learningResourceChatbotPrompt(input);
    if (!output) {
      throw new Error("The learning resource chatbot failed to generate a response.");
    }
    // Ensure the output conforms to the schema, especially if the model hallucinates an invalid format.
    return LearningResourceChatbotOutputSchema.parse(output);
  }
);
