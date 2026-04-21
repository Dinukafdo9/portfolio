
'use server';

/**
 * @fileOverview AI-powered tool to generate project descriptions.
 *
 * - generateProjectDescription - A function that generates a project description.
 * - ProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - ProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectDescriptionInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  projectType: z.string().describe('The type of project (e.g., web app, mobile app, library).'),
  projectSkills: z.string().describe('The skills and technologies used in the project (e.g., React, Node.js, TypeScript).'),
  projectDescription: z.string().describe('A detailed description of the project, its features, and its purpose.'),
});
export type ProjectDescriptionInput = z.infer<typeof ProjectDescriptionInputSchema>;

const ProjectDescriptionOutputSchema = z.object({
  projectSummary: z.string().describe('A compelling summary or elevator pitch for the project.'),
});
export type ProjectDescriptionOutput = z.infer<typeof ProjectDescriptionOutputSchema>;

export async function generateProjectDescription(input: ProjectDescriptionInput): Promise<ProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'projectDescriptionPrompt',
  input: {schema: ProjectDescriptionInputSchema},
  output: {schema: ProjectDescriptionOutputSchema},
  prompt: `You are an AI assistant that specializes in generating concise and compelling descriptions for software development projects.

  Based on the information provided, create a captivating summary or elevator pitch for the project.
  The summary should highlight the project's key features, technologies used, and its overall purpose.

  Project Name: {{{projectName}}}
  Project Type: {{{projectType}}}
  Skills and Technologies: {{{projectSkills}}}
  Detailed Description: {{{projectDescription}}}

  Summary:`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
    ],
  },
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: ProjectDescriptionInputSchema,
    outputSchema: ProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

