// src/ai/flows/enhance-booking-form-suggestions.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow to enhance booking form suggestions using AI.
 *
 * - enhanceBookingFormSuggestions - A function that takes partial form data and returns suggested completions.
 * - EnhanceBookingFormSuggestionsInput - The input type for the enhanceBookingFormSuggestions function.
 * - EnhanceBookingFormSuggestionsOutput - The output type for the enhanceBookingFormSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceBookingFormSuggestionsInputSchema = z.object({
  partialName: z.string().optional().describe('The partial name entered by the user.'),
  partialPhone: z.string().optional().describe('The partial phone number entered by the user.'),
  partialService: z.string().optional().describe('The partial service selected by the user.'),
});

export type EnhanceBookingFormSuggestionsInput = z.infer<typeof EnhanceBookingFormSuggestionsInputSchema>;

const EnhanceBookingFormSuggestionsOutputSchema = z.object({
  suggestedName: z.string().optional().describe('The AI-suggested completion for the name field.'),
  suggestedPhone: z.string().optional().describe('The AI-suggested completion for the phone number field.'),
  suggestedService: z.string().optional().describe('The AI-suggested completion for the service field.'),
});

export type EnhanceBookingFormSuggestionsOutput = z.infer<typeof EnhanceBookingFormSuggestionsOutputSchema>;

export async function enhanceBookingFormSuggestions(input: EnhanceBookingFormSuggestionsInput): Promise<EnhanceBookingFormSuggestionsOutput> {
  return enhanceBookingFormSuggestionsFlow(input);
}

const enhanceBookingFormSuggestionsPrompt = ai.definePrompt({
  name: 'enhanceBookingFormSuggestionsPrompt',
  input: {schema: EnhanceBookingFormSuggestionsInputSchema},
  output: {schema: EnhanceBookingFormSuggestionsOutputSchema},
  prompt: `You are an AI assistant that provides suggestions for completing a barber shop booking form.

  Based on the partial information provided, suggest completions for the name, phone number, and service fields.
  If you don't have enough information to provide a suggestion, leave the field blank.

  Partial Name: {{{partialName}}}
  Partial Phone: {{{partialPhone}}}
  Partial Service: {{{partialService}}}

  Name suggestion:
  Suggested Phone:
  Service suggestion: `,
});

const enhanceBookingFormSuggestionsFlow = ai.defineFlow(
  {
    name: 'enhanceBookingFormSuggestionsFlow',
    inputSchema: EnhanceBookingFormSuggestionsInputSchema,
    outputSchema: EnhanceBookingFormSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await enhanceBookingFormSuggestionsPrompt(input);
    return output!;
  }
);
