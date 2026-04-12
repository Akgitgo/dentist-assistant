# 🦷 DentAssist Pro

A full-stack dental office SaaS — built with **Next.js 14**, **Firebase (Spark/free)**, **Stripe**, and **Tailwind CSS**.  
Deployed on Vercel. Google OAuth login for up to 40+ users. Each user has their own profile, appointments, and payment history.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Google OAuth | Sign in with Google — no passwords. Up to unlimited users on Firebase Spark free plan. |
| 👤 User Profiles | Each user creates and edits their own profile (phone, DOB, address, medical notes). |
| 📅 Appointment Booking | 3-step booking flow: pick service → schedule date/time → confirm. |
| 💳 Stripe Payments | Secure card payments via Stripe Elements. Webhook records payments to Firestore. |
| ⭐ Reviews | Patients submit reviews; admins approve before publishing. |
| ⚙️ Admin Panel | Full admin: manage all appointments (status updates), view all patients, promote users to admin, moderate reviews. |
| 📱 Fully Responsive | Mobile-first Tailwind UI — works on phones, tablets, and desktops. |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd dentist-assistant
npm install
```

### 2. Set Up Firebase (Free — Spark Plan)

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → name it (e.g. `dentist-assistant`) → Continue
3. **Enable Firestore:**  
   - Build → Firestore Database → Create database → Start in **test mode** → pick region → Done
4. **Enable Google Auth:**  
   - Build → Authentication → Get started → Sign-in method → Google → Enable → Save
5. **Get config:**  
   - Project Settings (gear icon) → General → scroll to "Your apps" → Web → Register app → copy the config object

### 3. Set Up Stripe

1. Go to [dashboard.stripe.com](https://dashboard.stripe.com) → create account
2. Grab **Publishable key** and **Secret key** from Developers → API keys (use test keys!)
3. Add a webhook endpoint:
   - Developers → Webhooks → Add endpoint
   - URL: `https://your-vercel-domain.vercel.app/api/stripe-webhook`
   - Events: `payment_intent.succeeded`
   - Copy the **Signing secret**

### 4. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in all values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123:web:abc

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 5. Enable Firebase Auth Domain

In Firebase Console → Authentication → Settings → Authorized domains  
→ Add your Vercel domain (e.g. `dentist-assistant.vercel.app`)

### 6. Deploy Firestore Security Rules

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # select your project, use existing rules/indexes files
firebase deploy --only firestore:rules,firestore:indexes
```

### 7. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

### 8. Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel          # follow prompts; add env vars when asked
```

Or connect your GitHub repo to Vercel → it auto-deploys on every push.  
**Add all `.env.local` variables to Vercel project settings → Environment Variables.**

---

## 👤 Making Your First Admin

After signing in with your Google account for the first time:

1. Go to [Firebase Console](https://console.firebase.google.com) → Firestore Database
2. Find the `users` collection → find your document (by your UID)
3. Edit the `role` field from `"patient"` → `"admin"`
4. Refresh the app — you'll now see the Admin panel in the nav

After that, you can promote other users to admin directly from the **Admin → Patients** page in the app.

---

## 📁 Project Structure

```
dentist-assistant/
├── pages/
│   ├── index.js              # Landing page
│   ├── login.js              # Google OAuth sign-in
│   ├── dashboard.js          # Patient dashboard
│   ├── booking.js            # 3-step appointment booking
│   ├── appointments.js       # Patient's appointment list
│   ├── profile.js            # Profile editor + review form
│   ├── checkout.js           # Stripe payment page
│   ├── success.js            # Payment confirmation
│   └── api/
│       ├── create-payment-intent.js  # Stripe PaymentIntent
│       ├── stripe-webhook.js         # Stripe webhook → Firestore
│       └── schedule.js               # (alt) REST endpoint for bookings
│   └── admin/
│       ├── index.js          # Admin dashboard overview
│       ├── appointments.js   # Manage all appointments
│       ├── patients.js       # Manage users / promote admin
│       └── reviews.js        # Approve/delete reviews
├── components/
│   ├── Navbar.js             # Responsive nav with user dropdown
│   └── Layout.js             # Page wrapper
├── utils/
│   ├── firebase.js           # Firebase init + all DB helpers
│   └── AuthContext.js        # React context for auth state
├── styles/
│   └── globals.css           # Tailwind + Google Fonts
├── firestore.rules           # Firestore security rules
├── firestore.indexes.json    # Composite index definitions
├── .env.example              # Template for env vars
└── tailwind.config.js
```

---

## 🔒 Security Notes

- Firestore rules ensure patients can **only** read/write their own data
- Admin role is verified server-side via Firestore (not just client)
- Stripe webhook is verified using the signing secret — no spoofing possible
- Google OAuth tokens handled entirely by Firebase Auth — no passwords stored
- Payments collection is write-protected from clients (only webhook can write)

---

## 🆓 Firebase Spark (Free) Limits

| Resource | Free Limit | Typical usage for 30–40 users |
|---|---|---|
| Firestore reads | 50,000/day | ~200 reads/user/day × 40 = 8,000 ✅ |
| Firestore writes | 20,000/day | ~20 writes/user/day × 40 = 800 ✅ |
| Storage | 1 GiB | Text data only — well under limit ✅ |
| Authentication | Unlimited | ✅ |
| Hosting | 10 GB/month | Using Vercel instead ✅ |

For 30–40 users, Firebase Spark is **more than sufficient**.

---

## 📞 Support

Built with ❤️ for modern dental practices. For issues, open a GitHub issue or contact your developer.
