
"use server";

import { z } from 'zod';
import { Resend } from 'resend';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters."}),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export type ContactFormState = {
  message: string;
  status: 'success' | 'error';
  fieldErrors?: Record<string, string[] | undefined>;
};

const resendApiKey = process.env.RESEND_API_KEY;
const receiverEmail = process.env.CONTACT_FORM_RECEIVER_EMAIL;

let resend: Resend | null = null;
if (resendApiKey) {
  resend = new Resend(resendApiKey);
} else {
  console.warn("RESEND_API_KEY is not set. Email sending will be disabled.");
}

if (!receiverEmail) {
  console.warn("CONTACT_FORM_RECEIVER_EMAIL is not set. Defaulting to a placeholder if Resend is active, but this should be configured.");
}

export async function sendContactMessage(
  prevState: ContactFormState | undefined,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: "Form validation failed. Please check the fields.",
      status: 'error',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, subject, message } = validatedFields.data;

  if (!resend || !receiverEmail) {
    console.error("Resend client or receiver email is not configured. Logging to console instead.");
    console.log("Contact Form Submission Received on Server (Email Sending Disabled):");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject);
    console.log("Message:", message);
    return {
      message: "Server configuration error. Message logged, but not sent.",
      status: 'error',
    };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: `Contact Form <onboarding@resend.dev>`, // Replace with your verified domain or keep for testing
      to: [receiverEmail],
      subject: `New Contact Form Submission: ${subject}`,
      reply_to: email,
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return {
        message: `Failed to send message: ${error.message}. Please try again later.`,
        status: 'error',
      };
    }

    console.log("Email sent successfully via Resend:", data);
    return {
      message: "Thanks for reaching out! Your message has been sent.",
      status: 'success',
    };

  } catch (e: unknown) {
    console.error("Unexpected error sending email:", e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred";
    return {
      message: `An unexpected error occurred: ${errorMessage}. Please try again.`,
      status: 'error',
    };
  }
}
