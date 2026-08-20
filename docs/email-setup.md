# A3ZRH Email Setup (Brevo)

This guide explains how to configure transactional email so product enquiries reach the A3ZRH inbox.

## Overview

```
Browser → POST /api/enquiry → Brevo API → ritik.9869@gmail.com (testing)
```

- **API key stays server-side only** — never in frontend code or `NEXT_PUBLIC_*` variables.
- Customer email is set as **Reply-To** so you can reply directly from Gmail.

---

## 1. Create a Brevo account

1. Sign up at [https://www.brevo.com](https://www.brevo.com)
2. Complete account verification

## 2. Create an API key

1. Go to **SMTP & API** → **API Keys**
2. Create a new key with **Send emails** permission
3. Copy the key — you will not see it again

## 3. Configure a sender

1. Go to **Senders, Domains & Dedicated IPs** → **Senders**
2. Add a sender email address
3. Verify the sender via the confirmation email Brevo sends

**Important:** Do not use `noreply@a3zh.com` until the A3ZRH domain is verified in Brevo. Use the verified sender Brevo provides during development.

Later, after DKIM/SPF setup for `a3zh.com`, you can switch to:

- `sales@a3zh.com`
- `info@a3zh.com`

## 4. Environment variables

Copy `.env.example` to `.env.local` (never commit `.env.local`):

```env
BREVO_API_KEY=your_brevo_api_key_here
ENQUIRY_RECEIVER_EMAIL=ritik.9869@gmail.com
ENQUIRY_SENDER_EMAIL=your_verified_sender@example.com
ENQUIRY_SENDER_NAME=A3ZRH
EMAIL_TEST_MODE=true
SEND_CUSTOMER_CONFIRMATION=false
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3001
```

| Variable | Required | Description |
|----------|----------|-------------|
| `BREVO_API_KEY` | Yes | Brevo API key (server-only) |
| `ENQUIRY_RECEIVER_EMAIL` | Yes | Where business enquiries are delivered |
| `ENQUIRY_SENDER_EMAIL` | Yes | Verified sender in Brevo |
| `ENQUIRY_SENDER_NAME` | No | Display name (default: A3ZRH) |
| `EMAIL_TEST_MODE` | No | When `true`, all enquiries go to receiver email |
| `SEND_CUSTOMER_CONFIRMATION` | No | When `true`, customer gets confirmation email |

## 5. Start the dev server

```bash
cd a3zh-website
npm run dev
```

Open **http://127.0.0.1:3001**

## 6. Test an enquiry

1. Browse to **Branded Products**
2. Add **India Gate Classic Rice** to enquiry
3. Open **Enquiry List**
4. Fill in:
   - Name: Test Customer
   - Business Email: your-test@example.com
   - Country: United Arab Emirates
   - Message: Test enquiry from A3ZRH website
5. Click **Send Enquiry**

**Expected:**

- Frontend shows success with enquiry reference (e.g. `A3ZRH-ENQ-20260811-8F4K`)
- Email arrives at `ritik.9869@gmail.com`
- Subject: `NEW A3ZRH PRODUCT ENQUIRY — A3ZRH-ENQ-...`
- Reply in Gmail goes to the customer's email (Reply-To)

## 7. Test via curl (optional)

```bash
curl -X POST http://127.0.0.1:3001/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "type": "bulk",
    "name": "Test Customer",
    "email": "test@example.com",
    "country": "United Arab Emirates",
    "company": "A3ZRH Test Company",
    "mobile": "+971000000000",
    "requirementDetails": "This is a test enquiry from the A3ZRH website.",
    "locale": "en",
    "items": [
      { "productId": "bp-ig-classic", "productName": "ignored", "brandName": "ignored", "quantity": "10", "unit": "bags" }
    ]
  }'
```

Product names in the email are resolved **server-side** from the catalogue — browser-supplied names are not trusted.

## 8. Production checklist

- [ ] Replace test receiver with production business email
- [ ] Verify A3ZRH domain in Brevo (DKIM + SPF)
- [ ] Set `ENQUIRY_SENDER_EMAIL` to verified domain address
- [ ] Set `EMAIL_TEST_MODE=false`
- [ ] Optionally enable `SEND_CUSTOMER_CONFIRMATION=true`
- [ ] Confirm emails are not landing in spam
- [ ] Test Reply-To from Gmail/mobile

## Security

- API key is never exposed to the browser
- Honeypot field rejects bot submissions
- Rate limiting on `/api/enquiry`
- Product IDs validated against server catalogue
- User input sanitized (no header injection)
- Failed email sends return HTTP 500 — no fake success

## Troubleshooting

| Issue | Fix |
|-------|-----|
| 503 Unable to submit | Set `BREVO_API_KEY` and `ENQUIRY_SENDER_EMAIL` in `.env.local` |
| Brevo 401 | Invalid API key |
| Brevo 400 sender | Sender email not verified in Brevo |
| Email in spam | Complete domain authentication in Brevo |
| No email received | Check Brevo dashboard → Transactional → Logs |

Do **not** put your actual API key in this documentation or commit it to Git.
