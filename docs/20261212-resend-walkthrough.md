# Contact form and Resend: walkthrough

How the enquiry form on https://thebondstudio.co.za/contact/ gets an email to Grant, and how to change, test or fix it.

The full reference for the API behind the form, including accounts, DNS records and security, is `thebond-studio-setup.md` in the `intellify-contact-api` repo. This page covers what you need from the website side.

---

## 1. How it works

The site has no backend. The form posts JSON to the **Intellify Contact API**, a Cloudflare Worker. The Worker checks the request, looks up The Bond Studio's settings and asks **Resend** to send the email.

```text
Visitor on /contact/
      |  POST JSON (HTTPS)
      v
Intellify Contact API (Cloudflare Worker)
  https://intellify-contact-api.intellify.workers.dev/api/contact
      |  Resend API (key held as a Worker secret)
      v
Resend  (sends as website@intellify.co.za)
      |
      v
grant@thebondstudio.co.za  (plus a hidden BCC copy to Intellify)
```

- **The website holds no secrets.** It only knows the public API URL and its site ID.
- **The website can't choose the recipient.** Recipients live in the API's `wrangler.toml`.
- **Grant can just press Reply.** The visitor's email is set as Reply-To.
- **The sender is `The Bond Studio Website <website@intellify.co.za>`.** `intellify.co.za` is the domain verified in Resend. No DNS changes were made to `thebondstudio.co.za`.

---

## 2. Files in this repo

| File | Role |
|---|---|
| [_config.yml](../_config.yml) | Turns the form on or off and says where it sends |
| [contact.md](../contact.md) | The `/contact/` page. Includes the form only when `contact_form` is `true` |
| [_includes/contact.html](../_includes/contact.html) | The form's markup and the script that validates and submits it |
| [_includes/enquiry-steps.html](../_includes/enquiry-steps.html) | The "what happens next" steps shown after a successful send |
| [contact-test.md](../contact-test.md) | Hidden `/contact-test/` page. **Not part of this setup**: it still tests the old Broadsheet API |

### Settings in `_config.yml`

```yaml
contact_form: true
contactApiUrl: https://intellify-contact-api.intellify.workers.dev/api/contact
contactSiteId: thebondstudio.co.za
```

| Key | Meaning |
|---|---|
| `contact_form` | On/off switch. With `false`, `/contact/` shows the WhatsApp, call and email cards and "what happens next", with no form |
| `contactApiUrl` | Where the form posts |
| `contactSiteId` | Sent as `site`. Must **exactly** match the `[vars.SITES."thebondstudio.co.za"]` block in the API's `wrangler.toml` |

---

## 3. What the form sends

| Field (id) | Label | Required | Sent as |
|---|---|---|---|
| `fullName` | Name and surname | Yes | `name` |
| `emailAddress` | Email address | Yes | `email` (becomes the Reply-To) |
| `phoneNumber` | Phone number | No | `phone` |
| `loanOption` | I want to | Yes | First line of `message`: `Enquiry type: <option>` |
| `content` | Message | Yes | Rest of `message` |
| `location` | Hidden spam trap | — | Never sent |

Example request body:

```json
{
  "site": "thebondstudio.co.za",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+27 82 123 4567",
  "message": "Enquiry type: Compare home loan options\n\nI'd like to compare offers for a R2m property."
}
```

The API ignores any field it doesn't know. To collect something new, fold it into `message` the way `loanOption` is.

### API limits

| Field | Limit |
|---|---|
| `name` | 100 characters |
| `email` | 254 characters, `x@y.z` shape |
| `phone` | 30 characters |
| `message` | 5000 characters |

`name`, `email` and `phone` may not contain line breaks. Each IP address can send 5 requests a minute, counted across all Intellify sites.

---

## 4. What the visitor sees

1. **Validation:** missing fields or a bad email address show a message under the field, and nothing is sent.
2. **Sending:** the button reads "Sending..." and is disabled.
3. **Success** (the API returns 2xx): the form is replaced by "Thank you *first name*, your enquiry is with us", the next steps and a link to the affordability calculator.
4. **Failure** (any other status, a network error or a CORS block): "Sorry, your message could not be sent. Please try again, or WhatsApp us on ...". The form stays filled in so the visitor can try again.

**Spam trap:** the hidden `location` field is invisible to people but gets filled in by bots. If it has a value, the script shows the success message and sends nothing.

---

## 5. The email Grant receives

```text
From:     The Bond Studio Website <website@intellify.co.za>
To:       grant@thebondstudio.co.za
Reply-To: <visitor's email>
Subject:  New website enquiry — thebondstudio.co.za

Name:  Jane Smith
Email: jane@example.com
Phone: +27 82 123 4567

Message:
Enquiry type: Compare home loan options

I'd like to compare offers for a R2m property.
```

---

## 6. Common changes

| Task | Where | How |
|---|---|---|
| Hide or show the form | This repo | Set `contact_form` in `_config.yml`, then commit and push to `main` (GitHub Pages redeploys in about a minute) |
| Change the form fields or enquiry options | This repo | Edit `_includes/contact.html`, then commit and push |
| Change the recipient or BCC | `intellify-contact-api` | Edit `to` or `bcc` in `wrangler.toml`, run `npm run deploy`, then commit |
| Change the sender name | `intellify-contact-api` | Edit `from` and keep the `@intellify.co.za` address, deploy, then commit |
| Send from `@thebondstudio.co.za` | Resend + xneelo + API | Verify `thebondstudio.co.za` in Resend by adding its DNS records at xneelo, then change `from` and deploy |
| Rotate the Resend key | Resend + Cloudflare | Create a new sending-only key, run `npx wrangler secret put RESEND_API_KEY` in the API repo, then delete the old key. No redeploy needed |

If you rename `contactSiteId`, rename the matching block in `wrangler.toml` at the same time. Otherwise every submission gets a 403.

---

## 7. Testing

**Without sending an email.** These requests stop before Resend:

```sh
U=https://intellify-contact-api.intellify.workers.dev/api/contact

# Preflight: expect 204 and the origin echoed back
curl -s -o /dev/null -w "%{http_code} %header{access-control-allow-origin}\n" \
  -X OPTIONS -H "Origin: https://thebondstudio.co.za" $U

# Invalid email: expect 400
curl -s -X POST -H "Origin: https://thebondstudio.co.za" -H "Content-Type: application/json" \
  -d '{"site":"thebondstudio.co.za","name":"x","email":"bad","message":"hi"}' $U
```

On Windows, add `--ssl-no-revoke` to `curl` if it fails with a TLS error.

**End to end.** Submit the form on the live `/contact/` page and start the message with **TEST**. The email goes to Grant, so warn him first, or check your BCC copy.

**Locally.** `jekyll serve` on `localhost` can't send: `localhost` isn't in the site's allowed `origins`, so the API returns 403. To test locally, temporarily add the local origin (for example `http://localhost:4000`) to `origins` in `wrangler.toml` and deploy. Remove it again afterwards.

---

## 8. Troubleshooting

Start with your browser's developer tools: open **Network**, find the `/api/contact` request and check its status.

| Symptom | Likely cause | Fix |
|---|---|---|
| 403, or "blocked by CORS" in the console | The page's origin isn't in `origins`, or `contactSiteId` doesn't match `wrangler.toml` | Compare `_config.yml` and `wrangler.toml` character for character |
| 400 | A field failed validation (see section 3) | `npx wrangler tail` in the API repo logs `invalid_submission` with the field name |
| 429 | More than 5 submissions a minute from one IP | Wait a minute |
| 500 | Resend rejected the email or couldn't be reached | `npx wrangler tail` shows `resend_error`. The usual causes are a revoked key, an unverified domain or the Resend plan's limits |
| 200, but no email arrives | Spam filtering, or Resend is still delivering | Check the junk folder, then **Resend dashboard → Emails** for the delivery status |
| No request in the Network tab | The form is switched off, or the spam trap was filled in (browser autofill, rarely) | Check that `contact_form: true` is set |

**Logs:** run `npx wrangler tail` in the API repo, or open **Cloudflare dashboard → Workers → intellify-contact-api → Logs**. The logs record the site, origin and status, but never the message itself.

---

## 9. Known gaps

- **Lost enquiries:** submissions aren't stored. If Resend fails, the enquiry is lost, and the visitor is told to try again or use WhatsApp.
- **Workers.dev URL:** the API uses a `workers.dev` address. A custom domain (`contact.intellify.co.za`) is planned. When it goes live, update `contactApiUrl` here.
- **Out-of-date test page:** `contact-test.md` still points at the old Broadsheet API. Remove it or update it.
- **No confirmation email:** visitors don't get an auto-reply.
