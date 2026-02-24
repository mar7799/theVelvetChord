# The Velvet Cord — Exclusive Live Events

A simple, professional website for **The Velvet Cord**, a Dallas event company. Focus: family events.

## Form → Email

The contact form sends submissions to **thevelvetcord@gmail.com** via [FormSubmit.co](https://formsubmit.co).

**First-time setup:** When the form is first submitted, FormSubmit sends a confirmation email to thevelvetcord@gmail.com. Click the link in that email to activate deliveries. After that, all submissions will arrive in your inbox.

## Features

- Brand logo in hero and nav
- About, Services (family events), Contact
- Responsive, mobile-friendly
- Contact form (ready for backend integration)

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel

**Option A – CLI**
```bash
# Log in to Vercel (opens browser)
vercel login

# Deploy
vercel
```

**Option B – GitHub + Vercel**
1. Create a repo on GitHub and push this project.
2. Go to [vercel.com](https://vercel.com) → Add New Project → Import your repo.
3. Deploy (Vercel detects the static site from `vercel.json`).

## Files

```
Velvet Chord/
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── logo.png
├── favicon.svg
└── README.md
```
