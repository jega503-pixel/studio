// src/ai/flows/generate-decor-suggestions.ts
'use server';

/**
 * @fileOverview AI-powered decor suggestions flow.
 *
 * - generateDecorSuggestions - A function that generates decor suggestions based on product selections and user preferences.
 * - GenerateDecorSuggestionsInput - The input type for the generateDecorSuggestions function.
 * - GenerateDecorSuggestionsOutput - The return type for the generateDecorSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDecorSuggestionsInputSchema = z.object({
  productSelections: z
    .array(z.string())
    .describe('A list of product IDs that the user has selected.'),
  userPreferences: z
    .string()
    .describe('A description of the user\u2019s decor preferences, style, and room type.'),
});

export type GenerateDecorSuggestionsInput = z.infer<
  typeof GenerateDecorSuggestionsInputSchema
>;

const GenerateDecorSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'AI-generated suggestions for complementary items and room layouts.'
    ),
});

export type GenerateDecorSuggestionsOutput = z.infer<
  typeof GenerateDecorSuggestionsOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'generateDecorSuggestionsPrompt',
  input: {schema: GenerateDecorSuggestionsInputSchema},
  output: {schema: GenerateDecorSuggestionsOutputSchema},
  prompt: `You are an AI home decor assistant. Based on the user's product selections and preferences, provide suggestions for complementary items and room layouts.

Product Selections: {{{productSelections}}}
User Preferences: {{{userPreferences}}}

Suggestions:`,
});

const generateDecorSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateDecorSuggestionsFlow',
    inputSchema: GenerateDecorSuggestionsInputSchema,
    outputSchema: GenerateDecorSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function generateDecorSuggestions(
  input: GenerateDecorSuggestionsInput
): Promise<GenerateDecorSuggestionsOutput> {
  const result = await generateDecorSuggestionsFlow(input);
  return result;
}