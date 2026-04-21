"use server";

import { generateProjectDescription, type ProjectDescriptionInput, type ProjectDescriptionOutput } from '@/ai/flows/project-description-generator';

export async function handleGenerateSummary(
  data: ProjectDescriptionInput
): Promise<{ summary?: string; error?: string }> {
  try {
    const result: ProjectDescriptionOutput = await generateProjectDescription(data);
    if (result.projectSummary) {
      return { summary: result.projectSummary };
    } else {
      return { error: "AI failed to generate a summary. The output was empty." };
    }
  } catch (error) {
    console.error("Error generating project summary:", error);
    // It's good to check the error type and provide more specific messages if possible
    if (error instanceof Error) {
        return { error: `Failed to generate summary: ${error.message}` };
    }
    return { error: "An unexpected error occurred while generating the summary. Please check the server logs." };
  }
}
