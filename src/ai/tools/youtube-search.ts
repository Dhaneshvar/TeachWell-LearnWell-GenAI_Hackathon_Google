'use server';

import { ai } from '@/ai/genkit';
import { GoogleAuth } from 'google-auth-library';
import { z } from 'zod';

const youtubeSearchToolSchema = z.object({
  query: z.string().describe('The search query for YouTube.'),
});

export const searchYoutube = ai.defineTool(
  {
    name: 'searchYoutube',
    description: 'Searches YouTube for videos based on a query and returns the top 3 results.',
    inputSchema: youtubeSearchToolSchema,
    outputSchema: z.array(z.string()).describe('An array of YouTube video URLs.'),
  },
  async input => {
    console.log(`YouTube Search tool called with query: "${input.query}"`);
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
      throw new Error('YOUTUBE_API_KEY is not set in the environment variables.');
    }

    const auth = new GoogleAuth({
      scopes: 'https://www.googleapis.com/auth/youtube.force-ssl',
    });
    const client = await auth.getClient();

    const url = new URL('https://www.googleapis.com/youtube/v3/search');
    url.searchParams.append('part', 'snippet');
    url.searchParams.append('q', input.query);
    url.searchParams.append('type', 'video');
    url.searchParams.append('maxResults', '3');
    url.searchParams.append('key', apiKey);

    try {
      const response = await client.request({ url: url.toString() });
      const data = response.data as any;

      if (data.items && data.items.length > 0) {
        const videoLinks = data.items.map(
          (item: any) => `https://www.youtube.com/watch?v=${item.id.videoId}`
        );
        console.log('YouTube search successful, returning links:', videoLinks);
        return videoLinks;
      } else {
        console.log('No YouTube videos found for the query.');
        return [];
      }
    } catch (error) {
      console.error('Error fetching from YouTube API:', error);
      // Don't throw an error to the model, just return an empty array.
      // The model can then inform the user that it couldn't find any videos.
      return [];
    }
  }
);
