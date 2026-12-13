import { sendFormSubmissionEmail } from "@src/lib/formMailer";

export async function subscribeNewsletter({ email }: { email: string }) {
  // Also notify mpfacilitiesdigitalmarketing@gmail.com of every newsletter signup
  await sendFormSubmissionEmail({
    formId: "FORM-NEWSLETTER-01",
    formTitle: "Newsletter Subscription",
    replyTo: email,
    fields: {
      "Subscriber Email": email,
      Source: "MP Facilities Website Footer",
    },
  });

  // Optionally sync to Mailchimp if credentials are present
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const prefix = process.env.MAILCHIMP_SERVER_PREFIX || "us1";

  if (apiKey && audienceId) {
    try {
      await fetch(
        `https://${prefix}.api.mailchimp.com/3.0/lists/${audienceId}/members`,
        {
          method: "POST",
          headers: {
            Authorization: `apikey ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email_address: email,
            status: "subscribed",
            tags: ["MP Facilities Website"],
          }),
        }
      );
    } catch (err) {
      console.error("Mailchimp sync error:", err);
    }
  }

  return {
    success: true,
    message: "Thank you for subscribing to MP Facilities updates!",
  };
}

