# JC Camacho — Computer Engineering Portfolio Documentation

A personal portfolio and technical case study hub for **JC Camacho** (Bachelor of Science in Computer Engineering, BSCpE). Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and the **Pixel-Inspired Engineering Lab** design system.

---

## 🛠️ Technology Stack & Architecture

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict typing enabled)
- **Styling**: Tailwind CSS v4 with custom CSS variables (`globals.css`)
- **Icons**: Lucide React + custom SVG icons (`SocialIcons.tsx`)
- **Data Architecture**: Central typed content files in `src/data/` for easy information management
- **Email Delivery**: Server Route Handler (`src/app/api/contact/route.ts`) sends validated contact form submissions to the portfolio owner's inbox via Resend
- **SEO**: Dynamic `sitemap.ts`, `robots.ts`, OpenGraph metadata, semantic HTML5, and custom 404 handler

---

## 📁 Repository Directory Map

```text
src/
├── app/
│   ├── layout.tsx                # Root layout with navbar, footer, metadata
│   ├── page.tsx                  # Homepage (Hero, Highlights, Featured Projects, Skills, Award, CTA)
│   ├── projects/
│   │   ├── page.tsx              # Projects library with search & filter controls
│   │   └── [slug]/
│   │       └── page.tsx          # Dynamic case study template for published projects
│   ├── about/
│   │   └── page.tsx              # About JC Camacho & Engineering Philosophy
│   ├── skills/
│   │   └── page.tsx              # Project-linked skills matrix across 5 domains
│   ├── experience/
│   │   └── page.tsx              # Professional work & internship timeline
│   ├── education/
│   │   └── page.tsx              # Degree credentials & 2nd Place CLHRF Research Award
│   ├── resume/
│   │   └── page.tsx              # Printable CV & PDF download trigger
│   ├── contact/
│   │   └── page.tsx              # Contact page with interactive form
│   ├── notes/
│   │   ├── page.tsx              # Engineering notes / tech blog list
│   │   └── [slug]/page.tsx       # Tech article reader
│   ├── api/
│   │   └── contact/route.ts      # Server API handler for form validation & email delivery
│   ├── not-found.tsx             # Custom 404 error page
│   ├── sitemap.ts                # SEO sitemap
│   ├── robots.ts                 # SEO robots.txt
│   └── globals.css               # Pixel-Lab design tokens & grid textures
├── components/
│   ├── Navbar.tsx                # Sticky top bar with logo, menu & CLI trigger
│   ├── Footer.tsx                # Footer with social links & back-to-top button
│   ├── TerminalOverlay.tsx       # Interactive CLI shell (Shortcut: ~)
│   ├── ProjectCard.tsx           # Reusable case study card component
│   ├── StatusBadge.tsx           # Status indicator pill (Implemented, Prototype, Research, Concept)
│   ├── CodeBlock.tsx             # Syntax-highlighted code block with copy action
│   ├── ContactForm.tsx           # Validated contact form component
│   └── SocialIcons.tsx           # SVG brand icons (GitHub, LinkedIn)
├── data/
│   ├── personalData.ts           # Central personal info, experience, education, awards, skills
│   ├── projectsData.ts           # Full technical case study data
│   └── notesData.ts              # Sample engineering articles
└── types/
    └── portfolio.ts              # TypeScript interface schemas
```

---

## 🚀 How to Run & Build Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your web browser.

### 3. Verify Production Build
```bash
npm run build
```

---

## 📝 How to Update Portfolio Content

### Updating Personal Information & Experience
Open `src/data/personalData.ts`:
- Modify `personalInfo` (Headline, bio, contact email, social links).
- Update `experienceData` (Add new jobs, internships, freelance engagements).
- Update `awardData` (Add new research awards or certifications).
- Update `skillCategoriesData` (Add/edit technologies and link to project slugs).

### Adding or Updating Project Case Studies
Open `src/data/projectsData.ts`:
- Each project entry follows the `CaseStudy` TypeScript interface.
- Set `featured: true` to display the project on the Homepage.
- Update problem statements, system architecture details, hardware components, code snippets, and results/limitations.

### Adding Resume PDF
1. Place your official resume PDF file inside the `public/documents/` folder (e.g. `public/documents/JC_Camacho_Computer_Engineering_Resume.pdf`).
2. In `src/data/personalData.ts`, set `resumeAvailable: true`.

---

## ✉️ Configuring Contact Form Email Delivery

The contact form API route handler (`src/app/api/contact/route.ts`) sends the visitor's name, email, organization, inquiry type, subject, and message to `jccamacho119@gmail.com` via **Resend**.

1. Create an account at [Resend.com](https://resend.com) and create an API key.
2. For local development, add the key to `.env.local` (never commit this file):
```env
RESEND_API_KEY=re_your_api_key
CONTACT_FROM_EMAIL="JC Camacho Portfolio <onboarding@resend.dev>"
```
3. Add the same variables in your hosting provider's environment settings and redeploy. The default Resend onboarding sender can only send to an address allowed by Resend; for production delivery, verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that domain.

> **Note:** Without `RESEND_API_KEY`, the API returns an error and does not claim the message was sent. Visitors can email `jccamacho119@gmail.com` directly instead.

---

## 🌐 Deploying to Vercel

1. Push your repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js framework defaults (`npm run build`).
4. Add environment variables if using Resend email delivery.
5. Click **Deploy**.
