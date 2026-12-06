# DentAssist Pro

> Full-stack dental clinic SaaS with Google OAuth, appointment booking, Stripe payments, and an admin panel.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Firebase](https://img.shields.io/badge/Backend-Firebase-orange)
![Stripe](https://img.shields.io/badge/Payments-Stripe-635BFF)

## Overview

DentAssist Pro is a full-stack dental office portal built with Next.js 14, Firebase (Spark free plan), Stripe, and Tailwind CSS. Patients sign in with Google OAuth, manage their profiles, book appointments, pay online, and leave reviews—while admins manage schedules, patients, and review moderation.

## Key Features

- **Google OAuth:** Passwordless sign-in via Firebase Auth
- **3-Step Appointment Booking:** Pick service → schedule date/time → confirm
- **Stripe Payments:** Card payments via Stripe Elements with webhook sync to Firestore
- **User Profiles & Reviews:** Patient medical notes, appointment history, and moderated reviews
- **Admin Panel:** Manage appointments, view patients, promote admins, and moderate reviews

## Tech Stack

- **Framework:** Next.js 14, React, Tailwind CSS
- **Auth & Database:** Firebase Auth & Firestore
- **Payments:** Stripe Elements & Webhooks

## Installation & Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure your Firebase and Stripe keys.

## Roadmap

- [ ] Automated email/SMS appointment reminders

## License & Contributing

Contributions and issues are welcome via pull requests.
