'use server';

/**
 * @fileOverview A service description generator AI agent.
 *
 * - generateServiceDescriptions - A function that handles the service description generation process.
 * - GenerateServiceDescriptionsInput - The input type for the generateServiceDescriptions function.
 * - GenerateServiceDescriptionsOutput - The return type for the generateServiceDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateServiceDescriptionsInputSchema = z.object({
  serviceName: z.string().describe('The name of the service to describe.'),
  style: z.string().describe('The style of the description (e.g., modern, classic).'),
  targetAudience: z.string().describe('The target audience for the service.'),
});
export type GenerateServiceDescriptionsInput = z.infer<typeof GenerateServiceDescriptionsInputSchema>;

const GenerateServiceDescriptionsOutputSchema = z.object({
  description: z.string().describe('A compelling description of the service.'),
});
export type GenerateServiceDescriptionsOutput = z.infer<typeof GenerateServiceDescriptionsOutputSchema>;

export async function generateServiceDescriptions(input: GenerateServiceDescriptionsInput): Promise<GenerateServiceDescriptionsOutput> {
  return generateServiceDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateServiceDescriptionsPrompt',
  input: {schema: GenerateServiceDescriptionsInputSchema},
  output: {schema: GenerateServiceDescriptionsOutputSchema},
  prompt: `You are a marketing expert specializing in writing compelling service descriptions for barber shops.

You will use the service name, style, and target audience to create a description that will entice potential customers.

Service Name: {{{serviceName}}}
Style: {{{style}}}
Target Audience: {{{targetAudience}}}

Write a short, compelling description for the service. Focus on the benefits and appeal to the target audience.`,
});

const generateServiceDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateServiceDescriptionsFlow',
    inputSchema: GenerateServiceDescriptionsInputSchema,
    outputSchema: GenerateServiceDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
