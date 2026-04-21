"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { handleGenerateSummary } from '@/app/projects/[slug]/actions';
import type { ProjectDescriptionInput } from '@/ai/flows/project-description-generator';
import { Lightbulb, Loader2 } from 'lucide-react';

const FormSchema = z.object({
  projectName: z.string().min(1, "Project name is required"),
  projectType: z.string().min(1, "Project type is required"),
  projectSkills: z.string().min(1, "Skills are required (comma-separated)"),
  projectDescription: z.string().min(50, "Detailed description must be at least 50 characters"),
});

type FormValues = z.infer<typeof FormSchema>;

interface ProjectSummarizerFormProps {
  projectName: string;
  projectType: string;
  projectSkills: string;
  projectDescription: string;
}

export default function ProjectSummarizerForm({
  projectName,
  projectType,
  projectSkills,
  projectDescription,
}: ProjectSummarizerFormProps) {
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      projectName,
      projectType,
      projectSkills,
      projectDescription,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setGeneratedSummary(null);

    const inputForAI: ProjectDescriptionInput = {
      projectName: data.projectName,
      projectType: data.projectType,
      projectSkills: data.projectSkills,
      projectDescription: data.projectDescription,
    };

    try {
      const result = await handleGenerateSummary(inputForAI);
      if (result.error) {
        toast({
          title: "Error Generating Summary",
          description: result.error,
          variant: "destructive",
        });
      } else if (result.summary) {
        setGeneratedSummary(result.summary);
        toast({
          title: "Summary Generated!",
          description: "The AI-powered summary is ready.",
        });
      }
    } catch (error) {
      console.error("Failed to generate summary:", error);
      toast({
        title: "An Unexpected Error Occurred",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-card shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary-foreground flex items-center">
          <Lightbulb className="mr-3 h-8 w-8 text-accent" />
          AI Project Summarizer
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Generate a concise summary or elevator pitch for this project using AI.
          You can edit the details below to refine the AI&apos;s input.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="projectName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="E.g., My Awesome App" {...field} className="bg-input text-foreground" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Type</FormLabel>
                    <FormControl>
                      <Input placeholder="E.g., Web Application, Mobile App" {...field} className="bg-input text-foreground" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="projectSkills"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Skills & Technologies (comma-separated)</FormLabel>
                  <FormControl>
                    <Input placeholder="E.g., React, Node.js, Python, Figma" {...field} className="bg-input text-foreground" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="projectDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Detailed Project Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your project in detail..."
                      rows={8}
                      {...field}
                      className="bg-input text-foreground"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full md:w-auto hover:bg-accent hover:text-accent-foreground">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Summary'
              )}
            </Button>
          </form>
        </Form>

        {generatedSummary && (
          <div className="mt-8 p-6 bg-primary/10 border border-accent rounded-lg">
            <h3 className="font-headline text-xl font-semibold mb-2 text-accent">AI Generated Summary:</h3>
            <p className="text-foreground whitespace-pre-line">{generatedSummary}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
