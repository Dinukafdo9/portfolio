
"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from '@/hooks/use-toast';
import { Mail, Send, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { sendContactMessage, type ContactFormState } from './actions';
import Link from 'next/link';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full hover:bg-accent hover:text-accent-foreground group" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Sending...
        </>
      ) : (
        <>
          Send Message <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </>
      )}
    </Button>
  );
}

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Me - Code Canvas';
  }, []);
  
  const { toast } = useToast();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const [formState, formAction] = useFormState<ContactFormState | undefined, FormData>(
    sendContactMessage,
    undefined
  );

  useEffect(() => {
    if (formState?.status === 'success') {
      toast({
        title: "Message Sent!",
        description: formState.message,
      });
      form.reset();
    } else if (formState?.status === 'error') {
      toast({
        title: "Error",
        description: formState.message,
        variant: "destructive",
      });
      if (formState.fieldErrors) {
        for (const [fieldName, errors] of Object.entries(formState.fieldErrors)) {
          if (errors && errors.length > 0) {
            form.setError(fieldName as keyof ContactFormValues, { message: errors[0] });
          }
        }
      }
    }
  }, [formState, toast, form]);
  
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4 text-primary-foreground">Contact Me</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of something amazing. Feel free to reach out!
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-12">
        <Card className="bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary-foreground">Send a Message</CardTitle>
            <CardDescription className="text-muted-foreground">Fill out the form below and I&apos;ll get back to you as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} className="bg-input text-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your.email@example.com" {...field} className="bg-input text-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Project Inquiry, Collaboration Idea" {...field} className="bg-input text-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Your message here..." rows={5} {...field} className="bg-input text-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <SubmitButton />
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card shadow-xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary-foreground">Contact Information</CardTitle>
              <CardDescription className="text-muted-foreground">You can also reach me through these channels.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-6 w-6 text-accent" />
                <Link href="mailto:Dinukafernando2020@gmail.com" className="text-muted-foreground hover:text-accent transition-colors">
                  Dinukafernando2020@gmail.com
                </Link>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary-foreground">Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                I am currently available for freelance projects and full-time positions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
