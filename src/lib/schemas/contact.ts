import { z } from "zod";

export interface ContactValidationMessages {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function createContactSchema(messages: ContactValidationMessages) {
  return z.object({
    name: z.string().min(5, messages.name),
    email: z.email(messages.email),
    subject: z.string().min(5, messages.subject),
    message: z.string().min(20, messages.message),
  });
}

export const contactSchema = createContactSchema({
  name: "Name must be at least 5 characters.",
  email: "Enter a valid email address.",
  subject: "Subject must be at least 5 characters.",
  message: "Message must be at least 20 characters.",
});

export type ContactFormData = z.infer<typeof contactSchema>;
