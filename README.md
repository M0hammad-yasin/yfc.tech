# YFC TECH Website

The official landing page for **YFC TECH (Yasin Fusion Creations)** — Technology Meets Creativity.

A single-page marketing site for an international B2B digital services business:
website design and development, website redesign, AI chatbot integration, and
business automation for small and medium-sized businesses in the United States,
United Kingdom, Canada and Australia.

## What's on the page

- Sticky navigation with mobile menu and a "Get a Free Consultation" action
- Hero with a website + AI assistant visual built in HTML/CSS (no stock photos)
- Value proposition, three services with full capability lists
- Interactive before/after redesign comparison slider (fictional sample, labelled as such)
- Interactive simulated AI chatbot demonstration (scripted, labelled as a demo)
- Why choose YFC TECH, four-step process
- Free initial website review form and project contact form
- Floating WhatsApp button, full footer
- SEO metadata, Open Graph tags, and ProfessionalService structured data

## Tech

Plain static site, no build step:

- `index.html` — all content and structure
- `styles.css` — design system (midnight navy `#101B2B`, electric blue `#246BFD`,
  cloud white `#F5F7FA`, steel grey `#9AA8BA`), responsive layouts
- `script.js` — mobile menu, comparison slider, chatbot demo, form validation
- Fonts: Space Grotesk (headings) + Inter (body) from Google Fonts
- Logo: loaded from the YFC TECH GitHub avatar URL so the page works with
  text-only uploads; a local copy lives in `assets/yfc-logo.jpg`

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

**GitHub Pages (current target):** push these files to the `yfctech.github.io`
repository root. GitHub Pages serves `index.html` at
`https://yfctech.github.io` with no configuration.

**Vercel:** import the same repository in Vercel and deploy. No framework preset
or build command is needed; it is served as a static site. A custom domain can
be attached later in either host's settings.

## Forms: how they work today

There is no server backend yet, and the page says so honestly. Both forms
validate in the browser (inline errors, focus moves to the first problem), show
a short "preparing" state, then open WhatsApp with the visitor's details
prefilled, ready for them to press send. A mailto alternative with the same
details is offered in the confirmation message. Nothing is claimed as "sent"
until the visitor actually sends it.

Contact details used throughout:

- Email: yfc.techh@gmail.com
- WhatsApp: +92 355 5359164 (https://wa.me/923555359164)

## Swapping in a real form backend later

When you want submissions delivered without WhatsApp, pick one:

1. **Form service** (Formspree, Web3Forms, Basin): create a form endpoint,
   then in `script.js` replace the WhatsApp handoff inside `wireForm` with a
   `fetch` POST of the field values to that endpoint, and update the form
   notes in `index.html` to match.
2. **Serverless function** (Vercel/Netlify): add an `/api/contact` function
   that emails the submission (for example via Resend or SendGrid) and POST
   to it the same way.

Keep the existing validation and error states; only the submit destination
changes. Remember to add spam protection (honeypot or Turnstile) once a real
endpoint exists.

## Content rules

No testimonials, statistics, awards, client names or social links are shown,
because none have been supplied yet. Add them only when they are real and
verifiable. The before/after showcase and the chatbot demo use a fictional
dental clinic and are labelled as samples/demonstrations on the page.

© 2026 YFC TECH – Yasin Fusion Creations. All rights reserved.
