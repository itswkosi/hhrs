# Research Needs Navigator email delivery

When a visitor downloads their summary, the site also submits the PDF to Cloudflare Email Service for delivery to concierge@hephzibahhrs.ca. The results page discloses this before the download button. No contact information is collected, so the recipient cannot reply to the visitor unless they make contact separately.

Before enabling this in production:

1. Cloudflare Email Sending is configured for **notify.hephzibahhrs.ca**; messages are sent from **navigator@notify.hephzibahhrs.ca**. This dedicated subdomain preserves the existing root-domain email settings. Check the sending domain remains enabled and its DNS records are configured: https://developers.cloudflare.com/email-service/get-started/send-emails/.
2. Verify **concierge@hephzibahhrs.ca** as a destination address using Cloudflare's verification email. The current Workers plan requires this: https://developers.cloudflare.com/email-service/configuration/destination-addresses/.
3. Confirm that rate-limit namespace `1001` is not shared unintentionally with another Worker in the account; choose another positive integer in the Wrangler configuration if necessary. Cloudflare's binding limits are approximate and local to each Cloudflare location; use additional WAF controls for production abuse protection.
4. Deploy the Worker and test with a non-sensitive assessment. Confirm that the downloaded PDF matches the attachment received in the concierge inbox. A successful response means Cloudflare accepted the email, not that it reached the inbox; check Email Service delivery events if needed.

Local Wrangler development simulates email sending and does not deliver messages. The PDF attachment may be saved to local simulator files; use test data only. The site does not store PDFs, but Cloudflare Email Service and the recipient's mail provider process and retain the emailed copy according to their settings. Review those settings and applicable privacy requirements before production use.