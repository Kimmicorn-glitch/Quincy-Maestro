# Quincy Maestro AI

Production-ready MVP AI DJ platform built with Next.js 14, TypeScript, TailwindCSS, Prisma/PostgreSQL, NextAuth, Stripe, and OpenAI.

## Install

```bash
npm install
```

## Environment Setup

1. Copy `.env.example` to `.env`.
2. Fill in all values for PostgreSQL, NextAuth, Google OAuth, SMTP, Stripe, and OpenAI.

## Database Migration

```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Stripe Webhook (local)

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook secret into `STRIPE_WEBHOOK_SECRET`.

## Run Development Server

```bash
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Vercel Deployment

1. Push repository to Git provider.
2. Import project into Vercel.
3. Configure all environment variables from `.env.example`.
4. Add a PostgreSQL database and apply migrations:

```bash
npx prisma migrate deploy
```

5. Configure Stripe webhook endpoint to:

`https://<your-domain>/api/stripe/webhook`

## Notes

- Currency is configured in ZAR for Stripe subscriptions.
- Free plan includes sponsored track injection.
- Maestro and Platinum Maestro plans disable ad injection.
