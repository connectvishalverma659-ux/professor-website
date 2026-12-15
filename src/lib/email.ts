import { Resend } from "resend";
import type { QueryFormData } from "@/lib/validation";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendQueryEmail(data: QueryFormData) {
  const recipients = process.env.QUERY_TO_EMAILS
    ?.split(",")
    .map((email) => email.trim())
    .filter(Boolean);

  const from = process.env.EMAIL_FROM;

  if (!process.env.RESEND_API_KEY || !from || !recipients?.length) {
    throw new Error("Email configuration is missing.");
  }

  const { data: emailData, error } = await resend.emails.send({
    from,
    to: recipients,
    replyTo: data.email,
    subject: `Website Query: ${data.subject}`,
    text: `
New query received through the Professor Website.

Name: ${data.name}
Email: ${data.email}
Contact Number: ${data.contactNumber}
Subject: ${data.subject}

Query:
${data.query}
    `,
  });

  if (error) {
    console.error("Resend Email Error:", error);
    throw new Error("Unable to send the query email.");
  }

  return emailData;
}