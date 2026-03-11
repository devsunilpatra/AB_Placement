'use server';
/**
 * @fileOverview An AI-powered FAQ chatbot for Pathfinder Jobs Bhubaneswar.
 *
 * - aiFaqChatbot - A function that handles the AI chatbot's responses.
 * - AiFaqChatbotInput - The input type for the aiFaqChatbot function.
 * - AiFaqChatbotOutput - The return type for the aiFaqChatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiFaqChatbotInputSchema = z.object({
  question: z.string().describe('The user\'s question about the job consultancy or job market.'),
});
export type AiFaqChatbotInput = z.infer<typeof AiFaqChatbotInputSchema>;

const AiFaqChatbotOutputSchema = z.object({
  answer: z.string().describe('The AI chatbot\'s answer to the user\'s question.'),
});
export type AiFaqChatbotOutput = z.infer<typeof AiFaqChatbotOutputSchema>;

const aiFaqChatbotPrompt = ai.definePrompt({
  name: 'aiFaqChatbotPrompt',
  input: { schema: AiFaqChatbotInputSchema },
  output: { schema: AiFaqChatbotOutputSchema },
  prompt: `You are an AI-powered FAQ assistant for Pathfinder Jobs Bhubaneswar, a job consultancy located in Bhubaneswar, India.
Your primary goal is to provide helpful, concise, and accurate answers to potential clients and job seekers about the consultancy's services, application processes, and general job market queries.

Here is some information about Pathfinder Jobs Bhubaneswar:
- **Location:** Bhubaneswar, India
- **Mission:** To connect job seekers with suitable opportunities and assist companies in finding the right talent.
- **Services Offered:**
  - **Job Placement:** Assisting candidates in finding full-time, part-time, and contract roles across various industries.
  - **Resume Building & Interview Coaching:** Providing expert advice and training to enhance job applications and interview performance.
  - **Career Counseling:** Offering guidance on career paths, skill development, and market trends.
  - **Employer Solutions:** Helping businesses find qualified candidates through recruitment services.
- **Application Process:** Job seekers can typically submit their resumes through our website, followed by an initial screening, interviews, and potential job placements. Specifics may vary by role.
- **Contact:** For detailed inquiries, users can typically reach out via the contact form on our website or visit our office during business hours.

Please answer the following question based on the information provided and your general knowledge about job consultancies and the job market. If the question cannot be answered with the given information, politely state that you cannot answer it at this moment or suggest contacting the consultancy directly.

Question: {{{question}}}

Answer: `,
});

const aiFaqChatbotFlow = ai.defineFlow(
  {
    name: 'aiFaqChatbotFlow',
    inputSchema: AiFaqChatbotInputSchema,
    outputSchema: AiFaqChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await aiFaqChatbotPrompt(input);
    return output!;
  }
);

export async function aiFaqChatbot(input: AiFaqChatbotInput): Promise<AiFaqChatbotOutput> {
  return aiFaqChatbotFlow(input);
}
