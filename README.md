# ComplianceSync

A Next.js web app that helps Indian freelancers automate FIRC (Foreign Inward Remittance Certificate) requests.

## Features

- **Remittance tracking** – Record UTR, date, amount, purpose code, and sender details
- **Request automation** – Generate pre-filled email templates for your bank's forex team
- **Certificate storage** – Store and link FIRC certificates
- **Settings** – Save bank details and default purpose code for templates

## Tech Stack

- Next.js 14 (App Router)
- TailwindCSS + shadcn/ui
- Prisma + PostgreSQL
- NextAuth.js (Google OAuth)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

1. Clone and install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment file:

   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your values:

   - `DATABASE_URL` – PostgreSQL connection string
   - `NEXTAUTH_SECRET` – Run `openssl rand -base64 32`
   - `NEXTAUTH_URL` – e.g. `http://localhost:3000`
   - `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` – from [Google Cloud Console](https://console.cloud.google.com/)

4. Generate Prisma client and push schema:

   ```bash
   npm run db:generate
   npm run db:push
   ```

5. Run the dev server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login, register
│   ├── (dashboard)/     # Protected routes
│   ├── actions/         # Server actions
│   └── api/             # API routes
├── components/
│   ├── ui/              # shadcn components
│   ├── layout/
│   ├── remittances/
│   └── settings/
├── lib/
│   ├── validations/
│   └── utils.ts
└── hooks/
```

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Build for production
- `npm run start` – Start production server
- `npm run db:studio` – Open Prisma Studio
- `npm run db:migrate` – Run migrations
