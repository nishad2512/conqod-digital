'use server';

/**
 * @fileOverview Flow to generate background images similar to the metallictorus image.
 *
 * - generateBackgroundImages - A function that generates background images.
 * - GenerateBackgroundImagesInput - The input type for the generateBackgroundImages function.
 * - GenerateBackgroundImagesOutput - The return type for the generateBackgroundImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import * as fs from 'fs';

const GenerateBackgroundImagesInputSchema = z.object({
  imageDescription: z
    .string()
    .describe("Description of the desired background image, expanding on the 'metallictorus' style."),
  numberOfImages: z.number().default(1).describe('Number of background images to generate.'),
});
export type GenerateBackgroundImagesInput = z.infer<typeof GenerateBackgroundImagesInputSchema>;

const GenerateBackgroundImagesOutputSchema = z.object({
  images: z.array(z.string()).describe('Array of generated background image data URIs.'),
});
export type GenerateBackgroundImagesOutput = z.infer<typeof GenerateBackgroundImagesOutputSchema>;

export async function generateBackgroundImages(
  input: GenerateBackgroundImagesInput
): Promise<GenerateBackgroundImagesOutput> {
  return generateBackgroundImagesFlow(input);
}

const generateBackgroundImagesFlow = ai.defineFlow(
  {
    name: 'generateBackgroundImagesFlow',
    inputSchema: GenerateBackgroundImagesInputSchema,
    outputSchema: GenerateBackgroundImagesOutputSchema,
  },
  async input => {
    const {
      imageDescription,
      numberOfImages,
    } = input;

    const generatedImages = [];

    for (let i = 0; i < numberOfImages; i++) {\n      const {media} = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: `Generate a background image similar to a metallictorus, ${imageDescription}`,
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });

      if (media?.url) {
        generatedImages.push(media.url);
      }
    }

    return {images: generatedImages};
  }
);
