'use server';
/**
 * @fileOverview An AI chatbot assistant for MA AL-FALAAH, designed to answer frequently asked questions.
 *
 * - askFaq - A function that handles user questions and provides AI-generated answers.
 * - AskFaqInput - The input type for the askFaq function.
 * - AskFaqOutput - The return type for the askFaq function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskFaqInputSchema = z.object({
  question: z.string().describe('The user\'s question about MA AL-FALAAH.'),
});
export type AskFaqInput = z.infer<typeof AskFaqInputSchema>;

const AskFaqOutputSchema = z.object({
  answer: z
    .string()
    .describe('The AI\'s comprehensive answer to the user\'s question.'),
});
export type AskFaqOutput = z.infer<typeof AskFaqOutputSchema>;

export async function askFaq(input: AskFaqInput): Promise<AskFaqOutput> {
  return aiPoweredFaqAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredFaqPrompt',
  input: {schema: AskFaqInputSchema},
  output: {schema: AskFaqOutputSchema},
  prompt: `You are an AI chatbot assistant for MA AL-FALAAH, an educational institution. Your purpose is to answer frequently asked questions about the school, including topics related to academics, admissions, and general information. Provide helpful, concise, and accurate answers based on the information you have about MA AL-FALAAH. If you cannot answer a question based on your knowledge, state that you don't have enough information.

User's Question: {{{question}}}

Please provide a comprehensive answer to the user's question.`,
});

const aiPoweredFaqAssistantFlow = ai.defineFlow(
  {
    name: 'aiPoweredFaqAssistantFlow',
    inputSchema: AskFaqInputSchema,
    outputSchema: AskFaqOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
