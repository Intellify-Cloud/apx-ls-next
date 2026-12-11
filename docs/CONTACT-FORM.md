# Contact form

How the form on `/contact` gets an email to Craig, and how to change, test or fix it.

The form uses the shared **Intellify Contact API**. For the full walkthrough, accounts, DNS and security, see the docs in the private `intellify-contact-api` repo.

## How it works

```text
Visitor on /contact
      |  POST JSON (HTTPS)
      v
Intellify Contact API (Cloudflare Worker)
  https://intellify-contact-api.intellify.workers.dev/api/contact
      |  Resend API (key held as a Worker secret)
      v
Resend (sends as website@intellify.co.za)
      v
craig@apexleadership.co.za  (plus a hidden BCC copy to Intellify)
```

> **Testing phase:** for now the API sends Apex enquiries only to Intellify's inbox, not to Craig. To go live, set `to = ["craig@apexleadership.co.za"]` and add Intellify's address as `bcc` in the API's `wrangler.toml` and redeploy.

- The website holds no secrets. It only knows the API URL and its site ID.
- The recipient, BCC, sender and allowed origins live in the `[vars.SITES."apexleadership.co.za"]` block of the API's `wrangler.toml`.
- The visitor's email is the Reply-To, so Craig can just press Reply.
- The email layout (navy header, details, message, "Reply to <name>" button) is built in `src/resend.ts` in the API repo. Its name and colour come from `name` and `accent` in the same `wrangler.toml` block.

## Files

| File | Role |
|---|---|
| [lib/data.ts](../lib/data.ts) | `contactPage.contactApiUrl` and `contactPage.contactSiteId` |
| [app/contact/page.tsx](../app/contact/page.tsx) | The form, the submit logic, and the success and error states |

`components/sections/ContactFormSection.tsx` is not used anywhere and does not send.

## What gets sent

| Form field | Sent as |
|---|---|
| Your Name | `name` (max 100) |
| Your Email | `email` (max 254) |
| Subject | First line of `message`: `Subject: <text>` |
| Message | Rest of `message` (max 5000 in total) |
| `company` (hidden spam trap) | Never sent. If it has a value, the form shows success and sends nothing |

## What the visitor sees

1. **Sending:** the button reads "Sending..." and is disabled.
2. **Success (2xx):** the form is replaced by "Thank you *first name*, your message is with us".
3. **Failure (anything else, a network error or a CORS block):** a red message asks them to try again or email Craig. What they typed stays in the form.

## Allowed origins

The API only accepts posts from:

- `https://apexleadership.co.za`
- `https://www.apexleadership.co.za`
- `https://apex-leadership-next.vercel.app`

Vercel preview URLs and `localhost` get a 403, so the form shows the error message there. To test locally, temporarily add `http://localhost:3001` to `origins`, deploy the API, and remove it again afterwards.

If the site moves to another domain, add it to `origins` and redeploy the API from the `intellify-contact-api` repo with `npm run deploy`.

## Testing

```sh
U=https://intellify-contact-api.intellify.workers.dev/api/contact

# Preflight: expect 204
curl --ssl-no-revoke -s -o /dev/null -w "%{http_code}\n" \
  -X OPTIONS -H "Origin: https://apex-leadership-next.vercel.app" $U

# Invalid email: expect 400, no email sent
curl --ssl-no-revoke -s -X POST -H "Origin: https://apex-leadership-next.vercel.app" \
  -H "Content-Type: application/json" \
  -d '{"site":"apexleadership.co.za","name":"x","email":"bad","message":"hi"}' $U
```

For a test from start to finish, submit the live form with a message starting with **TEST**. Once the form is live it goes to Craig, so warn him first or check the BCC copy.

| Status | Meaning |
|---|---|
| 403 | The page's origin isn't in `origins`, or the site ID doesn't match `wrangler.toml` |
| 400 | A field failed validation |
| 429 | More than 5 sends a minute from one IP |
| 500 | Resend rejected the email. Run `npx wrangler tail` in the API repo |

If the API says 200 but no email arrives, check spam, then **Resend dashboard → Emails**.
