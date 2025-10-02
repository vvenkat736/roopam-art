'use server';

/**
 * @fileOverview AI-powered tool that analyzes commission requests, assesses the artist's availability and style match,
 * and suggests whether to accept or reject the request, automatically updating the item's status.
 *
 * - assessCommissionRequest - A function that assesses the commission request.
 * - AssessCommissionRequestInput - The input type for the assessCommissionRequest function.
 * - AssessCommissionRequestOutput - The return type for the assessCommissionRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessCommissionRequestInputSchema = z.object({
  commissionDetails: z
    .string()
    .describe('Detailed description of the artwork commission request.'),
  artistAvailability: z
    .string()
    .describe('Information about the artist availability for new commissions.'),
  artistStyle: z
    .string()
    .describe('Description of the artist style and expertise.'),
});
export type AssessCommissionRequestInput = z.infer<typeof AssessCommissionRequestInputSchema>;

const AssessCommissionRequestOutputSchema = z.object({
  acceptCommission: z
    .boolean()
    .describe(
      'Whether the commission request should be accepted based on the details, artist availability, and style match.'
    ),
  reason: z
    .string()
    .describe('The reason for accepting or rejecting the commission request.'),
});
export type AssessCommissionRequestOutput = z.infer<typeof AssessCommissionRequestOutputSchema>;

export async function assessCommissionRequest(
  input: AssessCommissionRequestInput
): Promise<AssessCommissionRequestOutput> {
  return assessCommissionRequestFlow(input);
}

const assessCommissionRequestPrompt = ai.definePrompt({
  name: 'assessCommissionRequestPrompt',
  input: {schema: AssessCommissionRequestInputSchema},
  output: {schema: AssessCommissionRequestOutputSchema},
  prompt: `You are an AI assistant that helps an art gallery admin assess new commission requests.

You will be provided with the commission details, the artist's availability, and a description of the artist's style.
Based on this information, you should determine whether the commission request should be accepted or rejected.

Commission Details: {{{commissionDetails}}}
Artist Availability: {{{artistAvailability}}}
Artist Style: {{{artistStyle}}}

Consider the artist's current workload, the complexity of the request, and whether the request aligns with the artist's style.

Your response should include a boolean value indicating whether to accept the commission (acceptCommission) and a clear reason for your decision (reason).  The reason should be no more than two sentences.

Output:
acceptCommission: true or false
reason: A short explanation of the decision.
`,
});

const assessCommissionRequestFlow = ai.defineFlow(
  {
    name: 'assessCommissionRequestFlow',
    inputSchema: AssessCommissionRequestInputSchema,
    outputSchema: AssessCommissionRequestOutputSchema,
  },
  async input => {
    const {output} = await assessCommissionRequestPrompt(input);
    return output!;
  }
);
